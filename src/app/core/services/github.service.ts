import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GithubProfile } from '../models/github-profile.interface';

@Injectable({ providedIn: 'root' })
export class GithubService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://api.github.com/users';

  getProfile(username: string): Observable<GithubProfile> {
    return this.http.get<GithubProfile>(`${this.baseUrl}/${username}`);
  }
}