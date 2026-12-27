import { inject, PLATFORM_ID } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { TipoUsuario } from "../models/login/LoginResponse";
import { AuthServiceService } from "../services/auth/auth-service.service";
import { isPlatformBrowser } from "@angular/common";

export const roleGuard: CanActivateFn = (route, state) => {

    if (!isPlatformBrowser(inject(PLATFORM_ID))) {
        return true;
    }

    const auth = inject(AuthServiceService);
    const router = inject(Router);

    return auth.iniciarSessao().then(() => {
        if (!auth.isLogged()) {
            return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
        }

        const roles = (route.data['roles'] ?? []) as TipoUsuario[];
        return roles.length === 0 || auth.hasRole(...roles)
            ? true
            : router.createUrlTree(['/acesso-negado']);
    });
}