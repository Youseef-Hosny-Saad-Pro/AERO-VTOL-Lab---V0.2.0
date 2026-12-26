import { AircraftConfigId, AircraftParameters } from '../types/aircraft';

export type CommercialModelId =
  | 'joby-s4'
  | 'archer-midnight'
  | 'ehang-eh216s'
  | 'beta-alia'
  | 'vertical-valo'
  | 'eve-embraer';

export type CertTone = 'emerald' | 'cyan' | 'amber' | 'slate';

export interface CommercialAircraftModel {
  id: CommercialModelId;
  company: string;
  model: string;
  displayName: string;
  shortLabel: string;
  baseConfigId: AircraftConfigId;
  archetypeNote: string;
  configuration: string;
  seats: string;
  rangeApprox: string;
  speedDisplay: string;
  cruiseKmhApprox: number;
  maxKmhApprox: number;
  certStatus: string;
  certBadge: string;
  certTone: CertTone;
  strengths: string;
  notes: string;
  accentHex: string;
  /**
   * Normalized subscale overrides mapped onto the simulator's reference
   * ~120 kg demonstrator envelope so 3D vectors, sliders, and polar charts
   * preserve each real aircraft's relative speed, drag, endurance, and disk loading.
   */
  parameterOverrides: Partial<AircraftParameters>;
}

export const COMMERCIAL_MODELS: CommercialAircraftModel[] = [
  {
    id: 'joby-s4',
    company: 'Joby Aviation',
    model: 'S4',
    displayName: 'Joby Aviation – S4',
    shortLabel: 'Joby S4',
    baseConfigId: 'tilt-rotor',
    archetypeNote: 'Simulated via Tilt-Rotor physics archetype',
    configuration: 'Tilt-rotor (6 tilting props)',
    seats: 'Pilot + 4',
    rangeApprox: '100–150 mi',
    speedDisplay: '~165–200 mph',
    cruiseKmhApprox: 280,
    maxKmhApprox: 320,
    certStatus: 'FAA Stage 5 / TIA flight testing; furthest Western program',
    certBadge: 'FAA Stage 5 / TIA',
    certTone: 'cyan',
    strengths: 'Speed, low noise (~45 dB), Toyota + Delta partnerships, Dubai exclusivity',
    notes: 'Closest to piloted commercial ops (Dubai target ~2027)',
    accentHex: '#22d3ee',
    parameterOverrides: {
      name: 'Joby Aviation – S4',
      shortName: 'Joby S4',
      tagline: 'Commercial Tilt-Rotor (6 tilting props) · Pilot + 4 · 100–150 mi · ~165–200 mph',
      massKg: 120,
      wingAreaM2: 3.3,
      wingspanM: 6.0,
      macM: 0.58,
      cruiseSpeedKmh: 280,
      maxAirspeedKmh: 320,
      referenceStallSpeedKmh: 88,
      stallAngleDeg: 14.5,
      stallCorridorKmh: [38, 126],
      cd0: 0.025,
      oswaldEfficiency: 0.85,
      liftPropDiameterM: 1.8,
      liftMotorMaxThrustN: 1180,
      liftMotorMaxRpm: 2400,
      cruisePropDiameterM: 1.8,
      motorEfficiency: 0.93,
      propulsiveEfficiency: 0.83,
      batteryVoltageV: 480,
      batteryCapacityAh: 52,
      maxTiltRateDegPerSec: 20,
    },
  },
  {
    id: 'archer-midnight',
    company: 'Archer Aviation',
    model: 'Midnight',
    displayName: 'Archer Aviation – Midnight',
    shortLabel: 'Archer Midnight',
    baseConfigId: 'tilt-rotor',
    archetypeNote: 'Simulated via Tilt-Rotor physics archetype',
    configuration: 'Vectored thrust / hybrid tilt (12 props: 6 tilt + 6 fixed)',
    seats: 'Pilot + 4',
    rangeApprox: '~60–100 mi',
    speedDisplay: '~150 mph',
    cruiseKmhApprox: 241,
    maxKmhApprox: 260,
    certStatus: 'All FAA Means of Compliance accepted; UAE restricted TC path; acquired Wisk',
    certBadge: 'FAA MoC · UAE TC',
    certTone: 'cyan',
    strengths: 'High production ambitions, United Airlines, quick-turn design, defense interest',
    notes: 'Strong second in US race; shorter design hops',
    accentHex: '#38bdf8',
    parameterOverrides: {
      name: 'Archer Aviation – Midnight',
      shortName: 'Archer Midnight',
      tagline: 'Vectored thrust / hybrid tilt (12 props) · Pilot + 4 · ~60–100 mi · ~150 mph',
      massKg: 130,
      wingAreaM2: 3.25,
      wingspanM: 5.6,
      macM: 0.6,
      cruiseSpeedKmh: 241,
      maxAirspeedKmh: 260,
      referenceStallSpeedKmh: 92,
      stallAngleDeg: 14.5,
      stallCorridorKmh: [40, 128],
      cd0: 0.031,
      oswaldEfficiency: 0.82,
      liftPropDiameterM: 1.68,
      liftMotorMaxThrustN: 1150,
      liftMotorMaxRpm: 2550,
      cruisePropDiameterM: 1.68,
      motorEfficiency: 0.91,
      propulsiveEfficiency: 0.8,
      batteryVoltageV: 420,
      batteryCapacityAh: 38,
      maxTiltRateDegPerSec: 18,
    },
  },
  {
    id: 'ehang-eh216s',
    company: 'EHang',
    model: 'EH216-S',
    displayName: 'EHang – EH216-S',
    shortLabel: 'EHang EH216-S',
    baseConfigId: 'quadplane',
    archetypeNote: 'Simulated via Quadplane multi-rotor physics archetype',
    configuration: 'Multicopter (multi-rotor)',
    seats: '2 (fully autonomous)',
    rangeApprox: '~22 mi',
    speedDisplay: '~80 mph',
    cruiseKmhApprox: 129,
    maxKmhApprox: 145,
    certStatus: 'Full CAAC type + production + operator certificates',
    certBadge: 'CAAC Full Cert',
    certTone: 'emerald',
    strengths: 'Only eVTOL flying paying passengers (China tourism/ops)',
    notes: 'Short range, slower, limited to China for now',
    accentHex: '#34d399',
    parameterOverrides: {
      name: 'EHang – EH216-S',
      shortName: 'EHang EH216-S',
      tagline: 'Autonomous Multicopter (multi-rotor) · 2 seats · ~22 mi · ~80 mph',
      massKg: 98,
      wingAreaM2: 1.85,
      wingspanM: 3.4,
      macM: 0.5,
      cruiseSpeedKmh: 129,
      maxAirspeedKmh: 145,
      referenceStallSpeedKmh: 96,
      stallAngleDeg: 14.0,
      stallCorridorKmh: [28, 108],
      cd0: 0.058,
      oswaldEfficiency: 0.72,
      liftPropDiameterM: 1.0,
      liftMotorMaxThrustN: 460,
      liftMotorMaxRpm: 4400,
      cruisePropDiameterM: 1.05,
      cruiseMotorMaxThrustN: 420,
      cruiseMotorMaxRpm: 3600,
      motorEfficiency: 0.88,
      propulsiveEfficiency: 0.76,
      batteryVoltageV: 300,
      batteryCapacityAh: 18,
    },
  },
  {
    id: 'beta-alia',
    company: 'Beta Technologies',
    model: 'ALIA (A250 / CX300)',
    displayName: 'Beta Technologies – ALIA (A250 VTOL / CX300 CTOL)',
    shortLabel: 'Beta ALIA',
    baseConfigId: 'lift-cruise',
    archetypeNote: 'Simulated via Lift + Cruise physics archetype',
    configuration: 'Lift + cruise / fixed-wing hybrid',
    seats: 'Pilot + ~4–5',
    rangeApprox: 'VTOL shorter; CTOL ~250+ mi',
    speedDisplay: '~150–170+ mph',
    cruiseKmhApprox: 255,
    maxKmhApprox: 275,
    certStatus: 'FAA special airworthiness / market-survey certificates; CTOL prioritised',
    certBadge: 'FAA Special / CTOL',
    certTone: 'amber',
    strengths: 'Cargo, medical, regional focus; charging network; pragmatic path',
    notes: 'Strong order backlog; less pure “air taxi” focus',
    accentHex: '#fbbf24',
    parameterOverrides: {
      name: 'Beta Technologies – ALIA',
      shortName: 'Beta ALIA',
      tagline: 'Lift + Cruise / A250 VTOL & CX300 CTOL · Pilot + ~4–5 · CTOL ~250+ mi',
      massKg: 146,
      wingAreaM2: 3.85,
      wingspanM: 6.4,
      macM: 0.62,
      cruiseSpeedKmh: 255,
      maxAirspeedKmh: 275,
      referenceStallSpeedKmh: 84,
      stallAngleDeg: 15.0,
      stallCorridorKmh: [35, 118],
      cd0: 0.032,
      oswaldEfficiency: 0.83,
      liftPropDiameterM: 1.25,
      liftMotorMaxThrustN: 600,
      liftMotorMaxRpm: 3500,
      cruisePropDiameterM: 1.45,
      cruiseMotorMaxThrustN: 720,
      cruiseMotorMaxRpm: 3600,
      motorEfficiency: 0.91,
      propulsiveEfficiency: 0.84,
      batteryVoltageV: 460,
      batteryCapacityAh: 58,
    },
  },
  {
    id: 'vertical-valo',
    company: 'Vertical Aerospace',
    model: 'Valo (ex-VX4)',
    displayName: 'Vertical Aerospace – Valo (ex-VX4)',
    shortLabel: 'Vertical Valo',
    baseConfigId: 'tilt-rotor',
    archetypeNote: 'Simulated via Tilt-Rotor physics archetype',
    configuration: 'Tilt / tilt-shift props',
    seats: 'Pilot + 4',
    rangeApprox: '~100 mi',
    speedDisplay: '~150–200 mph target',
    cruiseKmhApprox: 268,
    maxKmhApprox: 320,
    certStatus: 'UK CAA / EASA path; flight testing ongoing',
    certBadge: 'UK CAA / EASA',
    certTone: 'slate',
    strengths: 'European certification route',
    notes: 'Later timeline (often cited ~2029)',
    accentHex: '#a78bfa',
    parameterOverrides: {
      name: 'Vertical Aerospace – Valo (ex-VX4)',
      shortName: 'Vertical Valo',
      tagline: 'Tilt / tilt-shift props · Pilot + 4 · ~100 mi · ~150–200 mph target',
      massKg: 126,
      wingAreaM2: 3.25,
      wingspanM: 5.8,
      macM: 0.59,
      cruiseSpeedKmh: 268,
      maxAirspeedKmh: 320,
      referenceStallSpeedKmh: 90,
      stallAngleDeg: 14.5,
      stallCorridorKmh: [38, 126],
      cd0: 0.029,
      oswaldEfficiency: 0.83,
      liftPropDiameterM: 1.72,
      liftMotorMaxThrustN: 1120,
      liftMotorMaxRpm: 2500,
      cruisePropDiameterM: 1.72,
      motorEfficiency: 0.91,
      propulsiveEfficiency: 0.81,
      batteryVoltageV: 440,
      batteryCapacityAh: 44,
      maxTiltRateDegPerSec: 17,
    },
  },
  {
    id: 'eve-embraer',
    company: 'Eve Air Mobility',
    model: 'Embraer eVTOL',
    displayName: 'Eve Air Mobility (Embraer)',
    shortLabel: 'Eve (Embraer)',
    baseConfigId: 'lift-cruise',
    archetypeNote: 'Simulated via Lift + Cruise physics archetype',
    configuration: 'Lift + cruise',
    seats: 'Pilot + 4',
    rangeApprox: '~60 mi',
    speedDisplay: '~150 mph target',
    cruiseKmhApprox: 241,
    maxKmhApprox: 255,
    certStatus: 'ANAC primary; FAA/EASA validation targeted ~2028',
    certBadge: 'ANAC · FAA ~2028',
    certTone: 'amber',
    strengths: 'Large order pipeline, Embraer manufacturing/support network',
    notes: 'Stronger on orders than near-term flight hours',
    accentHex: '#60a5fa',
    parameterOverrides: {
      name: 'Eve Air Mobility (Embraer)',
      shortName: 'Eve (Embraer)',
      tagline: 'Lift + Cruise · Pilot + 4 · ~60 mi · ~150 mph target',
      massKg: 134,
      wingAreaM2: 3.55,
      wingspanM: 5.9,
      macM: 0.63,
      cruiseSpeedKmh: 241,
      maxAirspeedKmh: 255,
      referenceStallSpeedKmh: 87,
      stallAngleDeg: 14.5,
      stallCorridorKmh: [35, 118],
      cd0: 0.036,
      oswaldEfficiency: 0.8,
      liftPropDiameterM: 1.18,
      liftMotorMaxThrustN: 560,
      liftMotorMaxRpm: 3750,
      cruisePropDiameterM: 1.35,
      cruiseMotorMaxThrustN: 680,
      cruiseMotorMaxRpm: 3500,
      motorEfficiency: 0.9,
      propulsiveEfficiency: 0.82,
      batteryVoltageV: 400,
      batteryCapacityAh: 36,
    },
  },
];

export const COMMERCIAL_MODEL_MAP: Record<CommercialModelId, CommercialAircraftModel> =
  COMMERCIAL_MODELS.reduce(
    (acc, model) => {
      acc[model.id] = model;
      return acc;
    },
    {} as Record<CommercialModelId, CommercialAircraftModel>
  );

export function applyCommercialModelParams(
  base: AircraftParameters,
  model: CommercialAircraftModel
): AircraftParameters {
  const merged: AircraftParameters = {
    ...structuredClone(base),
    ...model.parameterOverrides,
    configId: model.baseConfigId,
  };

  // Sync individual motor specifications to match overridden propulsion values
  merged.motors = merged.motors.map((m) => {
    if (m.role !== 'cruise') {
      return {
        ...m,
        propDiameter: merged.liftPropDiameterM,
        maxThrustN: merged.liftMotorMaxThrustN,
        maxRpm: merged.liftMotorMaxRpm,
        efficiency: merged.motorEfficiency,
      };
    }
    return {
      ...m,
      propDiameter: merged.cruisePropDiameterM,
      maxThrustN: merged.cruiseMotorMaxThrustN,
      maxRpm: merged.cruiseMotorMaxRpm,
      efficiency: merged.motorEfficiency,
    };
  });

  return merged;
}
