import type { IconType } from 'react-icons';
import { FaTooth } from 'react-icons/fa6';
import {
  LuScissors, LuSparkles, LuDroplet, LuUtensils, LuCoffee, LuFlame, LuLeaf, LuCar, LuWrench, LuGauge, LuStethoscope,
  LuHeart, LuShieldCheck, LuHouse, LuKey, LuScale, LuFileText, LuPawPrint, LuDumbbell, LuBookOpen, LuFlower2, LuStar,
  LuUsers, LuCalendar, LuAward, LuArrowRightLeft, LuSmile, LuSyringe,
} from 'react-icons/lu';
import type { IkonAdi } from '@/data/sektorler';

const HARITA: Record<IkonAdi, IconType> = {
  scissors: LuScissors, sparkle: LuSparkles, drop: LuDroplet, utensils: LuUtensils, coffee: LuCoffee, flame: LuFlame,
  leaf: LuLeaf, car: LuCar, wrench: LuWrench, gauge: LuGauge, tooth: FaTooth, stetho: LuStethoscope, heart: LuHeart,
  shield: LuShieldCheck, home: LuHouse, key: LuKey, scale: LuScale, doc: LuFileText, paw: LuPawPrint, dumbbell: LuDumbbell,
  book: LuBookOpen, flower: LuFlower2, star: LuStar, users: LuUsers, calendar: LuCalendar, award: LuAward,
  swap: LuArrowRightLeft, smile: LuSmile, syringe: LuSyringe,
};

export default function Ikon({ ad, className }: { ad: IkonAdi; className?: string }) {
  const I = HARITA[ad] || LuStar;
  return <I aria-hidden="true" className={className} />;
}
