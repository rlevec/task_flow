import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FetchService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:6060/api';

  get<TResponse>(path: string): Observable<TResponse> {
    return this.http.get<TResponse>(`${this.apiUrl}${path}`, { withCredentials: true });
  }

  post<TResponse, TBody>(path: string, body: TBody): Observable<TResponse> {
    return this.http.post<TResponse>(`${this.apiUrl}${path}`, body, { withCredentials: true });
  }
}
