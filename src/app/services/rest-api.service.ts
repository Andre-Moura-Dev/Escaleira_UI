import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';

// O header Authorization NÃO é montado aqui: o authInterceptor adiciona o token
// e cuida do refresh automático quando a API responde 401.
@Injectable({
  providedIn: 'root'
})
export class RestApiService {
  protected headers = new HttpHeaders({ 'Content-Type': 'application/json' });

  constructor(
    protected http: HttpClient
  ) { }

  public sendPost<O>(url: string, obj?: object): Observable<any> {
    return this.http.post(url, JSON.stringify(obj), { headers: this.headers });
  }

  public sendPut(url: string, obj?: object): Observable<any> {
    return this.http.put(url, JSON.stringify(obj), { headers: this.headers });
  }

  public sendDelete<O>(url: string, parametter?: any): Observable<any> {
    return this.http.delete(url, { headers: this.headers, params: parametter });
  }

  public sendGet(url: string, parametter?: any): Observable<any> {
    return this.http.get(url, { headers: this.headers, params: parametter });
  }

  public sendGetWithCustomHeaders(url: string, headers: HttpHeaders): Observable<any> {
    return this.http.get(url, { headers: headers });
  }

  public sendPostWithCustomHeaders(url: string, body: any, headers: HttpHeaders): Observable<any> {
    return this.http.post(url, body, { headers: headers });
  }

  public sendGetResponse(url: string, searchParametter?: URLSearchParams): Observable<object> {
    const parametterQuery: string = (searchParametter != null) ? '?' + searchParametter.toString() : '';
    return this.http.get(url + parametterQuery, { headers: this.headers, observe: 'response' });
  }

  getJson(arquivoJson: string): Promise<any> {
    return firstValueFrom(this.http.get<any>(arquivoJson));
  }

  public getWithoutToken(url: any): Observable<any> {
    return this.http.get(url);
  }

  public postWithoutToken(url: any, dto: any): Observable<any> {
    return this.http.post(url, JSON.stringify(dto), { headers: this.headers });
  }

  public putWithoutToken(url: any, dto: any): Observable<any> {
    return this.http.put(url, JSON.stringify(dto), { headers: this.headers });
  }

  // O Content-Type fica por conta do navegador (multipart); o token vem do interceptor
  public upload(url: string, files: any): Observable<any> {
    return this.http.put(url, files);
  }
}