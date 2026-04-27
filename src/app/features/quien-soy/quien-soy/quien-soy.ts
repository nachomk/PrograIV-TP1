import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { GithubService } from '../../../core/services/github.service';
import { GithubProfile } from '../../../core/models/github-profile.interface';

@Component({
  selector: 'app-quien-soy',
  standalone: false,
  templateUrl: './quien-soy.html',
  styleUrl: './quien-soy.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuienSoy {
  private readonly githubService = inject(GithubService);

  readonly profile$: Observable<GithubProfile> =
    this.githubService.getProfile('nachomk');
}