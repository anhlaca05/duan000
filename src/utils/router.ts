import { routeByPath, routePaths } from '../data/routes'
import type { RouteKey } from '../types'

export function readRoute(): RouteKey {
  const hashPath = window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '')

  if (hashPath) {
    const cleanPath = `/${hashPath}`
    window.history.replaceState(null, '', cleanPath)
  }

  const rawPath = window.location.pathname.replace(/^\/?/, '').replace(/\/$/, '')
  const path = rawPath || routePaths.home

  if (path.startsWith('rooms/') && path !== routePaths.rooms) {
    return 'roomDetail'
  }

  return routeByPath[path] ?? 'notFound'
}

export function getRouteParam(param: 'roomId') {
  if (param !== 'roomId') {
    return null
  }

  const [, roomId] = window.location.pathname.match(/^\/?rooms\/([^/]+)\/?$/) ?? []
  return roomId ?? null
}

export function toRoutePath(route: RouteKey, params: Record<string, string> = {}) {
  const template = routePaths[route]
  return `/${template.replace(':roomId', params.roomId ?? '')}`.replace(/\/$/, '') || '/'
}

export function setRoute(route: RouteKey, params?: Record<string, string>) {
  const nextPath = toRoutePath(route, params)

  if (window.location.pathname === nextPath) {
    window.dispatchEvent(new PopStateEvent('popstate'))
    return
  }

  window.history.pushState(null, '', nextPath)
  window.dispatchEvent(new PopStateEvent('popstate'))
}
