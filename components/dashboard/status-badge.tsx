import { cn } from "@/lib/utils";

type Status = "pendente" | "pago" | "recebido" | "agendado" | "atrasado" | "conciliado" | "divergente" | "confirmado";

const statusStyles: Record<Status, string> = {
  pendente: "bg-[#fef3c7] text-[#d97706]",
  pago: "bg-[#d1fae5] text-[#059669]",
  recebido: "bg-[#d1fae5] text-[#059669]",
  agendado: "bg-[#dbeafe] text-[#0f4c81]",
  atrasado: "bg-[#fee2e2] text-[#dc2626]",
  conciliado: "bg-[#d1fae5] text-[#059669]",
  divergente: "bg-[#fee2e2] text-[#dc2626]",
  confirmado: "bg-[#d1fae5] text-[#059669]",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={cn("inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium capitalize", statusStyles[status])}>
      {status}
    </span>
  );
}
