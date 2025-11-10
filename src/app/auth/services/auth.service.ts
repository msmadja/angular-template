import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpService } from '../../core/services/http.service';

export interface User {
  id: string;
  username: string;
  email: string;
  token?: string;
}

/**
 * Authentication Service
 * Handles user authentication, login, logout, and token management
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser$: Observable<User | null>;
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'current_user';

  constructor(private httpService: HttpService) {
    // Initialize with stored user if available
    const storedUser = this.getStoredUser();
    this.currentUserSubject = new BehaviorSubject<User | null>(storedUser);
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  /**
   * Get current user value
   */
  get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Check if user is authenticated
   */
  get isAuthenticated(): boolean {
    return !!this.currentUserValue && !!this.getToken();
  }

  /**
   * Login user
   * @param username Username
   * @param password Password
   * @returns Observable of User
   */
  login(username: string, password: string): Observable<User> {
    return new Observable(observer => {
      // In mock mode, simulate login
      const mockUser: User = {
        id: '1',
        username,
        email: `${username}@example.com`,
        token: 'mock-jwt-token-' + Date.now()
      };

      // Store user and token
      this.setUser(mockUser);
      this.setToken(mockUser.token!);

      observer.next(mockUser);
      observer.complete();

      // In real API mode, you would call:
      // return this.httpService.post<User>('/auth/login', { username, password })
      //   .pipe(
      //     tap(user => {
      //       this.setUser(user);
      //       this.setToken(user.token!);
      //     })
      //   );
    });
  }

  /**
   * Logout user
   */
  logout(): void {
    // Clear stored data
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);

    // Update subject
    this.currentUserSubject.next(null);

    // In real API mode, you might want to call logout endpoint
    // this.httpService.post('/auth/logout', {}).subscribe();
  }

  /**
   * Get stored authentication token
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Set authentication token
   */
  private setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  /**
   * Set current user
   */
  private setUser(user: User): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  /**
   * Get stored user from localStorage
   */
  private getStoredUser(): User | null {
    const userJson = localStorage.getItem(this.USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  }
}
