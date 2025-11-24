export const TRUCK_TYPES = {
  V: "V",
  VHZ: "VHZ",
  C: "C",
  SB: "SB",
  ST: "ST",
  VM: "VM",
  R: "R",
  RHZ: "RHZ",
  RM: "RM",
  F: "F",
  FT: "FT",
  FH: "FH",
  FD: "FD",
  FO: "FO",
  FR: "FR",
  CI: "CI",
  SD: "SD",
  SR: "SR",
  SN: "SN",
  DD: "DD",
  LB: "LB",
  LO: "LO",
  CN: "CN",
  IR: "IR",
  DT: "DT",
  HB: "HB",
  PO: "PO",
} as const;

export type TruckTypeValue = (typeof TRUCK_TYPES)[keyof typeof TRUCK_TYPES];

export const TRUCK_TYPES_GROUP_KEYS = {
  ALL: "all",
  VAN: "van",
  REEFER: "reefer",
  FLATBED: "flatbed",
  STEP_DECK: "step_decks",
  LOWBOY: "lowboy",
  CONTAINERS_INTERMODAL: "containers_intermodal",
  DUMP_HOPPER: "dump_hopper",
  POWER: "power_only",
} as const;

export const TRUCK_TYPES_GROUP_LABEL_BY_KEY: Record<
  TruckTypesGroupKeyType,
  string
> = {
  [TRUCK_TYPES_GROUP_KEYS.ALL]: "All",
  [TRUCK_TYPES_GROUP_KEYS.VAN]: "Van",
  [TRUCK_TYPES_GROUP_KEYS.REEFER]: "Reefer",
  [TRUCK_TYPES_GROUP_KEYS.FLATBED]: "Flatbed",
  [TRUCK_TYPES_GROUP_KEYS.STEP_DECK]: "Step Decks",
  [TRUCK_TYPES_GROUP_KEYS.LOWBOY]: "Lowboy",
  [TRUCK_TYPES_GROUP_KEYS.CONTAINERS_INTERMODAL]: "Containers & Intermodal",
  [TRUCK_TYPES_GROUP_KEYS.DUMP_HOPPER]: "Dump & Hopper",
  [TRUCK_TYPES_GROUP_KEYS.POWER]: "Power Only",
};

export type TruckTypesGroupKeyType =
  (typeof TRUCK_TYPES_GROUP_KEYS)[keyof typeof TRUCK_TYPES_GROUP_KEYS];

const VAN_VALUES = [
  TRUCK_TYPES.V,
  TRUCK_TYPES.VHZ,
  TRUCK_TYPES.C,
  TRUCK_TYPES.SB,
  TRUCK_TYPES.ST,
  TRUCK_TYPES.VM,
];
const REEFER_VALUES = [TRUCK_TYPES.R, TRUCK_TYPES.RHZ, TRUCK_TYPES.RM];
const FLATBED_VALUES = [
  TRUCK_TYPES.F,
  TRUCK_TYPES.FT,
  TRUCK_TYPES.FH,
  TRUCK_TYPES.FD,
  TRUCK_TYPES.FO,
  TRUCK_TYPES.FR,
  TRUCK_TYPES.CI,
];
const STEP_DECK_VALUES = [
  TRUCK_TYPES.SD,
  TRUCK_TYPES.SR,
  TRUCK_TYPES.SN,
  TRUCK_TYPES.DD,
];
const LOWBOY_VALUES = [TRUCK_TYPES.LB, TRUCK_TYPES.LO];
const CONTAINERS_INTERMODAL_VALUES = [TRUCK_TYPES.CN, TRUCK_TYPES.IR];
const DUMP_HOPPER_VALUES = [TRUCK_TYPES.DT, TRUCK_TYPES.HB];
const POWER_VALUES = [TRUCK_TYPES.PO];

export const TRUCK_TYPES_GROUPS: Record<
  TruckTypesGroupKeyType,
  TruckTypeValue[]
> = {
  [TRUCK_TYPES_GROUP_KEYS.ALL]: Object.values(TRUCK_TYPES),
  [TRUCK_TYPES_GROUP_KEYS.VAN]: VAN_VALUES,
  [TRUCK_TYPES_GROUP_KEYS.REEFER]: REEFER_VALUES,
  [TRUCK_TYPES_GROUP_KEYS.FLATBED]: FLATBED_VALUES,
  [TRUCK_TYPES_GROUP_KEYS.STEP_DECK]: STEP_DECK_VALUES,
  [TRUCK_TYPES_GROUP_KEYS.LOWBOY]: LOWBOY_VALUES,
  [TRUCK_TYPES_GROUP_KEYS.CONTAINERS_INTERMODAL]: CONTAINERS_INTERMODAL_VALUES,
  [TRUCK_TYPES_GROUP_KEYS.DUMP_HOPPER]: DUMP_HOPPER_VALUES,
  [TRUCK_TYPES_GROUP_KEYS.POWER]: POWER_VALUES,
} as const;

export const TRUCK_TYPES_GROUP_VARIANT: Record<
  TruckTypesGroupKeyType,
  "default" | "success" | "warning" | "danger" | "info"
> = {
  [TRUCK_TYPES_GROUP_KEYS.ALL]: "default",
  [TRUCK_TYPES_GROUP_KEYS.VAN]: "info",
  [TRUCK_TYPES_GROUP_KEYS.REEFER]: "success",
  [TRUCK_TYPES_GROUP_KEYS.FLATBED]: "danger",
  [TRUCK_TYPES_GROUP_KEYS.STEP_DECK]: "warning",
  [TRUCK_TYPES_GROUP_KEYS.LOWBOY]: "info",
  [TRUCK_TYPES_GROUP_KEYS.CONTAINERS_INTERMODAL]: "danger",
  [TRUCK_TYPES_GROUP_KEYS.DUMP_HOPPER]: "success",
  [TRUCK_TYPES_GROUP_KEYS.POWER]: "warning",
};

export const TRUCK_TYPES_LABELS_BY_VALUE: Record<TruckTypeValue, string> = {
  [TRUCK_TYPES.V]: "Dry Van",
  [TRUCK_TYPES.VHZ]: "Dry Van Hazmat",
  [TRUCK_TYPES.C]: "Cargo Van",
  [TRUCK_TYPES.SB]: "Straight Box Truck",
  [TRUCK_TYPES.ST]: "Straight Truck",
  [TRUCK_TYPES.VM]: "Van / Team",
  [TRUCK_TYPES.R]: "Reefer",
  [TRUCK_TYPES.RHZ]: "Reefer Hazmat",
  [TRUCK_TYPES.RM]: "Reefer Multi",
  [TRUCK_TYPES.F]: "Flatbed",
  [TRUCK_TYPES.FT]: "Flatbed Truck",
  [TRUCK_TYPES.FH]: "Flatbed Hotshot'",
  [TRUCK_TYPES.FD]: "Flatbed Step Deck",
  [TRUCK_TYPES.FO]: "Flatbed Over-Dimensional",
  [TRUCK_TYPES.FR]: "Flatbed Removable Gooseneck (RGN)'",
  [TRUCK_TYPES.CI]: "Conestoga",
  [TRUCK_TYPES.SD]: "Step Deck",
  [TRUCK_TYPES.SR]: "Step Deck Removable Gooseneck",
  [TRUCK_TYPES.SN]: "Step Deck with Ramps",
  [TRUCK_TYPES.DD]: "Double Drop",
  [TRUCK_TYPES.LB]: "Lowboy",
  [TRUCK_TYPES.LO]: "Lowboy Oversize",
  [TRUCK_TYPES.CN]: "Container",
  [TRUCK_TYPES.IR]: "Intermodal",
  [TRUCK_TYPES.DT]: "Dump Trailer",
  [TRUCK_TYPES.HB]: "Hopper Bottom",
  [TRUCK_TYPES.PO]: "Power Only",
};

export const TRUCK_TYPE_BADGE_VARIANT: Record<
  TruckTypeValue,
  "default" | "success" | "warning" | "danger" | "info"
> = {
  [TRUCK_TYPES.V]: "default",
  [TRUCK_TYPES.VHZ]: "default",
  [TRUCK_TYPES.C]: "success",
  [TRUCK_TYPES.SB]: "warning",
  [TRUCK_TYPES.ST]: "warning",
  [TRUCK_TYPES.VM]: "info",
  [TRUCK_TYPES.R]: "success",
  [TRUCK_TYPES.RHZ]: "success",
  [TRUCK_TYPES.RM]: "success",
  [TRUCK_TYPES.F]: "danger",
  [TRUCK_TYPES.FT]: "danger",
  [TRUCK_TYPES.FH]: "danger",
  [TRUCK_TYPES.FD]: "danger",
  [TRUCK_TYPES.FO]: "danger",
  [TRUCK_TYPES.FR]: "danger",
  [TRUCK_TYPES.CI]: "info",
  [TRUCK_TYPES.SD]: "warning",
  [TRUCK_TYPES.SR]: "warning",
  [TRUCK_TYPES.SN]: "warning",
  [TRUCK_TYPES.DD]: "success",
  [TRUCK_TYPES.LB]: "info",
  [TRUCK_TYPES.LO]: "info",
  [TRUCK_TYPES.CN]: "default",
  [TRUCK_TYPES.IR]: "default",
  [TRUCK_TYPES.DT]: "warning",
  [TRUCK_TYPES.HB]: "info",
  [TRUCK_TYPES.PO]: "default",
} as const;

export const TRUCK_TYPES_OPTIONS = Object.entries(
  TRUCK_TYPES_LABELS_BY_VALUE,
).map(([value, label]) => ({ value, label }));
