import { Atalho } from '@/componentes/atalho';
import { Site } from '@/componentes/site';
export default function L({ children }: { children: React.ReactNode }) { return <Site><Atalho />{children}</Site>; }
