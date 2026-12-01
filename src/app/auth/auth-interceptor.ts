import { HttpInterceptorFn } from '@angular/common/http'

// permet de recuperer le cookie a envoyer à l'api lorsqu'on a besoin d'etre connecté
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req.clone({ withCredentials: true }))
}
