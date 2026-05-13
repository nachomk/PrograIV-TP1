import {
    ChangeDetectorRef,
    Component,
    ElementRef,
    OnInit,
    ViewChild,
    inject,
  } from '@angular/core';
  import { CommonModule } from '@angular/common';
  import { FormsModule } from '@angular/forms';
  import { MatCardModule } from '@angular/material/card';
  import { MatFormFieldModule } from '@angular/material/form-field';
  import { MatInputModule } from '@angular/material/input';
  import { MatButtonModule } from '@angular/material/button';
  import { MatIconModule } from '@angular/material/icon';
  import { Chat as ChatService } from '../../services/chat';
  import { Supabase } from '../../services/supabase';
  
  @Component({
    selector: 'app-chat',
    standalone: true,
    imports: [
      CommonModule,
      FormsModule,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
    ],
    templateUrl: './chat.html',
    styleUrl: './chat.css',
  })
  export class Chat implements OnInit {
    private readonly chatService = inject(ChatService);
    private readonly supabase = inject(Supabase);
    private readonly cdr = inject(ChangeDetectorRef);
  
    @ViewChild('listaMensajes') listaMensajes?: ElementRef<HTMLDivElement>;
  
    protected readonly mensajes$ = this.chatService.mensajes$;
    protected readonly emailActual = this.supabase.obtenerUsuarioActual()?.email ?? '';
  
    protected nuevoMensaje = '';
    protected enviando = false;
  
    async ngOnInit(): Promise<void> {
      await this.chatService.inicializar();
      this.mensajes$.subscribe(() => {
        setTimeout(() => this.scrollAlFinal(), 50);
        this.cdr.detectChanges();
      });
    }
  
    protected async enviar(): Promise<void> {
      const texto = this.nuevoMensaje.trim();
      if (!texto || this.enviando) return;
  
      const usuario = this.supabase.obtenerUsuarioActual();
      if (!usuario?.email) return;
  
      const { data: usuarioData } = await this.supabase.obtenerUsuarioPorEmail(usuario.email);
      const nombre = (usuarioData as { nombre?: string } | null)?.nombre ?? usuario.email;
  
      this.enviando = true;
      await this.chatService.enviar(texto, usuario.email, nombre);
      this.nuevoMensaje = '';
      this.enviando = false;
      this.cdr.detectChanges();
    }
  
    private scrollAlFinal(): void {
      const el = this.listaMensajes?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    }
  }