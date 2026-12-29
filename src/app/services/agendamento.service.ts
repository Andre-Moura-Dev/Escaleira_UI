import { Injectable } from '@angular/core';
import { RestApiService } from './rest-api.service';
import { AbstractService } from './abstract.service';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AgendamentoService extends AbstractService<object> {

  public override api: string;

  constructor(http: RestApiService) { 
    super(http);
    this.api = `${environment.apiUrl}/agendamentos`;
  }

  public getAll(): Observable<any> {
    const url = this.api + '/listar';
    return this.http.sendGet(url);
  }

  public postAgendamentos(dto: any): Observable<any> {
    const url = this.api + "/cadastrar";
    return this.http.sendPost(url, dto);
  }

  public putAgendamentos(id: number, dto: any): Observable<any> {
    const url = this.api + `/atualizar/${id}`;
    return this.http.sendPut(url, dto);
  }

  public deleteAgendamentos(id: number): Observable<any> {
    const url = this.api + `/deletar/${id}`;
    return this.http.sendDelete(url);
  }

  public getPorId(id: number): Observable<any> {
    const url = this.api + '/buscar-por-id/';
    return this.http.sendGet(url);
  }
}
