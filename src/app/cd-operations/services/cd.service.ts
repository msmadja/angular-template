import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from '../../core/services/http.service';
import { Cd } from '../../shared/models/cd.model';

/**
 * CD Service
 * Handles all CD-related API operations
 * Service is completely agnostic to mock/real API - HTTP service handles that
 */
@Injectable({
  providedIn: 'root'
})
export class CdService {
  constructor(private httpService: HttpService) {}

  /**
   * Get all CDs
   * Mock mode: GET /assets/mock-data/cds.json
   * API mode: GET {apiUrl}/cds
   */
  getCds(): Observable<Cd[]> {
    return this.httpService.get<Cd[]>('/cds');
  }

  /**
   * Get CD by ID
   * @param id CD ID
   */
  getCdById(id: string): Observable<Cd> {
    return this.httpService.get<Cd>(`/cds/${id}`);
  }

  /**
   * Create new CD
   * @param cd CD data
   */
  createCd(cd: Cd): Observable<Cd> {
    return this.httpService.post<Cd>('/cds', cd);
  }

  /**
   * Update existing CD
   * @param id CD ID
   * @param cd Updated CD data
   */
  updateCd(id: string, cd: Cd): Observable<Cd> {
    return this.httpService.put<Cd>(`/cds/${id}`, cd);
  }

  /**
   * Delete CD
   * @param id CD ID
   */
  deleteCd(id: string): Observable<void> {
    return this.httpService.delete<void>(`/cds/${id}`);
  }
}
