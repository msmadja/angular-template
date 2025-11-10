import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

/**
 * Core HTTP Service
 * Handles API calls with automatic mock/real API switching based on environment
 * In mock mode: appends .json to endpoints and uses mock data from assets
 * In API mode: calls real backend endpoints
 */
@Injectable({
  providedIn: 'root'
})
export class HttpService {
  private readonly baseUrl = environment.apiBaseUrl;
  private readonly isMockMode = environment.isMockMode;

  constructor(private http: HttpClient) {}

  /**
   * Builds the complete URL for the API call
   * Adds .json suffix when in mock mode
   */
  private buildUrl(endpoint: string): string {
    const finalEndpoint = this.isMockMode ? `${endpoint}.json` : endpoint;
    return `${this.baseUrl}${finalEndpoint}`;
  }

  /**
   * GET request
   * @param endpoint API endpoint (e.g., '/cds' or '/cds/123')
   * @returns Observable of type T
   */
  get<T>(endpoint: string): Observable<T> {
    return this.http.get<T>(this.buildUrl(endpoint));
  }

  /**
   * POST request
   * @param endpoint API endpoint
   * @param data Request body
   * @returns Observable of type T
   */
  post<T>(endpoint: string, data: any): Observable<T> {
    return this.http.post<T>(this.buildUrl(endpoint), data);
  }

  /**
   * PUT request
   * @param endpoint API endpoint
   * @param data Request body
   * @returns Observable of type T
   */
  put<T>(endpoint: string, data: any): Observable<T> {
    return this.http.put<T>(this.buildUrl(endpoint), data);
  }

  /**
   * PATCH request
   * @param endpoint API endpoint
   * @param data Request body
   * @returns Observable of type T
   */
  patch<T>(endpoint: string, data: any): Observable<T> {
    return this.http.patch<T>(this.buildUrl(endpoint), data);
  }

  /**
   * DELETE request
   * @param endpoint API endpoint
   * @returns Observable of type T
   */
  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(this.buildUrl(endpoint));
  }
}
