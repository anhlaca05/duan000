import { featuredRoom, rooms } from '../data/rooms'
import type { Room } from '../types'
import { getRouteParam } from './router'

const selectedRoomKey = 'vipBooking.selectedRoomId'
const selectedServiceTotalKey = 'vipBooking.selectedServiceTotal'

export function rememberRoom(roomId: string) {
  window.sessionStorage.setItem(selectedRoomKey, roomId)
}

export function getSelectedRoom(): Room {
  const routeRoomId = getRouteParam('roomId')
  const storedRoomId = window.sessionStorage.getItem(selectedRoomKey)
  const room = rooms.find((item) => item.id === routeRoomId || item.id === storedRoomId)

  if (room) {
    rememberRoom(room.id)
  }

  return room ?? featuredRoom
}

export function parseServicePrice(price: string) {
  return Number(price.replace(/[^\d.]/g, '')) || 0
}

export function rememberServiceTotal(total: number) {
  window.sessionStorage.setItem(selectedServiceTotalKey, String(total))
}

export function getSelectedServiceTotal() {
  return Number(window.sessionStorage.getItem(selectedServiceTotalKey)) || 0
}
