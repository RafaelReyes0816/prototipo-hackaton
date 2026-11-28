import {
  AlertCircle,
  Award,
  CheckCircle2,
  Clock,
  Hourglass,
  MinusCircle,
  XCircle,
} from 'lucide-react'
import type {
  BookingStatus,
  ContributionStatus,
  OperationalStatus,
} from '../types/velay'

export function OperationalStatusBadge({ status }: { status: OperationalStatus }) {
  switch (status) {
    case 'Disponible':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1E6B45] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-bold text-[#1E6B45]">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          Disponible
        </span>
      )
    case 'Pocos cupos':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A85B00] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-bold text-[#A85B00]">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Pocos cupos
        </span>
      )
    case 'Completo':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8102E] bg-[#C8102E] px-2.5 py-1 text-[11px] font-bold text-[#FFFFFF]">
          <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Completo
        </span>
      )
    case 'Cerrado':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#191919] bg-[#191919] px-2.5 py-1 text-[11px] font-bold text-[#F7F5F0]">
          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Cerrado
        </span>
      )
    case 'Pendiente de actualización':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#A85B00] bg-[#F7F5F0] px-2.5 py-1 text-[11px] font-bold text-[#A85B00]">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          Pendiente de actualización
        </span>
      )
  }
}

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  switch (status) {
    case 'Pendiente':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A85B00] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-bold text-[#A85B00]">
          <Hourglass className="h-3.5 w-3.5" aria-hidden="true" />
          Pendiente
        </span>
      )
    case 'Confirmada':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1E6B45] bg-[#1E6B45] px-2.5 py-1 text-[11px] font-bold text-[#FFFFFF]">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          Confirmada
        </span>
      )
    case 'Completada':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#191919] bg-[#191919] px-2.5 py-1 text-[11px] font-bold text-[#FFFFFF]">
          <Award className="h-3.5 w-3.5 text-[#C8102E]" aria-hidden="true" />
          Completada
        </span>
      )
    case 'Rechazada':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8102E] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-bold text-[#C8102E]">
          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Rechazada
        </span>
      )
    case 'Cancelada':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#191919]/30 bg-[#EAE5DC] px-2.5 py-1 text-[11px] font-bold text-[#191919]">
          <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Cancelada
        </span>
      )
    case 'Vencida':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#191919]/40 bg-[#EAE5DC] px-2.5 py-1 text-[11px] font-bold text-[#191919]">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          Vencida
        </span>
      )
  }
}

export function ContributionStatusBadge({ status }: { status: ContributionStatus }) {
  switch (status) {
    case 'Validado':
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#1E6B45] px-2.5 py-0.5 text-[11px] font-bold text-[#FFFFFF]">
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
          Validado
        </span>
      )
    case 'Pendiente':
    case 'En revisión':
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-[#A85B00] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-bold text-[#A85B00]">
          <Clock className="h-3 w-3" aria-hidden="true" />
          {status}
        </span>
      )
    case 'Requiere corrección':
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-[#C8102E] bg-[#F7F5F0] px-2.5 py-0.5 text-[11px] font-bold text-[#C8102E]">
          <AlertCircle className="h-3 w-3" aria-hidden="true" />
          Requiere corrección
        </span>
      )
    case 'Rechazado':
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#191919] px-2.5 py-0.5 text-[11px] font-bold text-[#FFFFFF]">
          <XCircle className="h-3 w-3" aria-hidden="true" />
          Rechazado
        </span>
      )
  }
}
