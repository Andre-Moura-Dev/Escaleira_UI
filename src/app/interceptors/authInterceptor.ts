import { 
    HttpErrorResponse, 
    HttpInterceptorFn, 
    HttpRequest 
} from "@angular/common/http";
import { inject } from "@angular/core";
import { catchError, switchMap, throwError } from "rxjs";
import { ToastrService } from "ngx-toastr";
import { environment } from "../environments/environment";
import { AuthServiceService } from "../services/auth/auth-service.service";

const ROTAS_PUBLICAS = ['/auth/login', '/auth/refresh', '/usuarios/cadastrar'];

function ehRotaPublica(url: string): boolean {
    return ROTAS_PUBLICAS.some(rota => url.includes(rota));
}

function rotasComToken<T>(req: HttpRequest<T>, token: string | null): HttpRequest<T> {
    return token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const auth = inject(AuthServiceService);
    const toastr = inject(ToastrService);

    if (!req.url.startsWith(environment.apiUrl) || ehRotaPublica(req.url)) {
        return next(req);
    }

    const ehLogout = req.url.includes('/auth/logout');

    return next(rotasComToken(req, auth.accessToken())).pipe(
        catchError((error: HttpErrorResponse) => {

            if (error.status === 401 && !ehLogout) {

                // Sem sessão, volta para login
                if (!auth.isLogged()) {
                    auth.encerrarSessao();
                    return throwError(() => error);
                }

                // Renova pelo cookie
                return auth.renovarSessao().pipe(
                    catchError((refreshError: HttpErrorResponse) => {
                        if (refreshError.status === 401 || refreshError.status === 403) {
                            auth.encerrarSessao();
                        }
                        return throwError(() => error);
                    }),
                    switchMap(resposta => next(rotasComToken(req, resposta.accessToken)))
                );
            }

            if (error.status === 403) {
                toastr.error('Você não tem permissão para realizar esta ação.', 'Acesso negado');
            }

            return throwError(() => error);
        })
    );
};