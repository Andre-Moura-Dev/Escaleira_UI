import { inject, PLATFORM_ID } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthServiceService } from "../services/auth/auth-service.service";
import { isPlatformBrowser } from "@angular/common";

export const authGuard: CanActivateFn = async (_route, state) => {

    if (!isPlatformBrowser(inject(PLATFORM_ID))) {
        return true;
    }

    const auth = inject(AuthServiceService);
    const router = inject(Router);

    await auth.iniciarSessao();

    return auth.isLogged()
        ? true
        : router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};