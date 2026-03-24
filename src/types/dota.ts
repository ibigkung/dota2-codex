export interface HeroStat {
  id: number;
  name: string;
  localized_name: string;
  primary_attr: 'str' | 'agi' | 'int' | 'all';
  attack_type: 'Melee' | 'Ranged';
  roles: string[];
  img: string;
  icon: string;
  base_health: number;
  base_health_regen: number;
  base_mana: number;
  base_mana_regen: number;
  base_armor: number;
  base_mr: number;
  base_attack_min: number;
  base_attack_max: number;
  base_str: number;
  base_agi: number;
  base_int: number;
  str_gain: number;
  agi_gain: number;
  int_gain: number;
  attack_range: number;
  projectile_speed: number;
  attack_rate: number;
  move_speed: number;
  turn_rate: number | null;
  cm_enabled: boolean;
  legs: number;
  pro_ban: number;
  hero_id: number;
  pro_win: number;
  pro_pick: number;
}

export interface ItemStat {
  id: number;
  img: string;
  dname?: string;
  qual?: string;
  cost?: number;
  notes?: string;
  mc?: number | boolean;
  cd?: number | boolean;
  lore?: string;
  components?: string[] | null;
  created?: boolean;
  charges?: number | boolean;
}
