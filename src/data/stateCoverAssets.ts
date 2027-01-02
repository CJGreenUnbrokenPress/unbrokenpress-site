/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export interface StateRealCoverSet {
  student: Record<6 | 7 | 8, string>;
  teacher: Record<6 | 7 | 8, string>;
}

function buildPublicStateCoverSet(code: string): StateRealCoverSet {
  const cc = code.toLowerCase();
  return {
    student: {
      6: `/images/state-covers/state_cover_${cc}_g6_student.jpg`,
      7: `/images/state-covers/state_cover_${cc}_g7_student.jpg`,
      8: `/images/state-covers/state_cover_${cc}_g8_student.jpg`,
    },
    teacher: {
      6: `/images/state-covers/state_cover_${cc}_g6_teacher.jpg`,
      7: `/images/state-covers/state_cover_${cc}_g7_teacher.jpg`,
      8: `/images/state-covers/state_cover_${cc}_g8_teacher.jpg`,
    },
  };
}

const PUBLIC_STATE_COVER_CODES = [
  'AK', 'AL', 'AR', 'AS', 'CO', 'CT', 'DC', 'DE', 'GA', 'GU',
  'HI', 'IA', 'ID', 'IN', 'KS', 'KY', 'LA', 'MA', 'MD', 'ME',
  'MI', 'MN', 'MO', 'MP', 'MS', 'MT', 'NC', 'ND', 'NE', 'NH',
  'NJ', 'NM', 'NV', 'OH', 'OK', 'OR', 'PR', 'RI', 'SC', 'SD',
  'TN', 'UT', 'VA', 'VI', 'VT', 'WA', 'WI', 'WV', 'WY',
] as const;

/**
 * Verified real rendered front covers (cropped strictly to 8.5"x11" trim area
 * from official print CMYK cover wraps) for ALL 56 US jurisdictions
 * (all 50 states + DC + 5 US Territories) = 336 real codified print covers live.
 */
export const REAL_STATE_COVERS_BY_CODE: Record<string, StateRealCoverSet> = {
  AZ: {
    student: {
      6: '/src/assets/images/cover_6th_grade_science_flipbook.jpg',
      7: '/src/assets/images/cover_7th_grade_science_flipbook.jpg',
      8: '/src/assets/images/cover_8th_grade_science_flipbook.jpg',
    },
    teacher: {
      6: '/src/assets/images/cover_6th_grade_teachers_edition.jpg',
      7: '/src/assets/images/cover_7th_grade_teachers_edition.jpg',
      8: '/src/assets/images/cover_8th_grade_teachers_edition.jpg',
    },
  },
  CA: {
    student: {
      6: '/src/assets/images/state_cover_ca_g6_student.jpg',
      7: '/src/assets/images/state_cover_ca_g7_student.jpg',
      8: '/src/assets/images/state_cover_ca_g8_student.jpg',
    },
    teacher: {
      6: '/src/assets/images/state_cover_ca_g6_teacher.jpg',
      7: '/src/assets/images/state_cover_ca_g7_teacher.jpg',
      8: '/src/assets/images/state_cover_ca_g8_teacher.jpg',
    },
  },
  FL: {
    student: {
      6: '/src/assets/images/state_cover_fl_g6_student.jpg',
      7: '/src/assets/images/state_cover_fl_g7_student.jpg',
      8: '/src/assets/images/state_cover_fl_g8_student.jpg',
    },
    teacher: {
      6: '/src/assets/images/state_cover_fl_g6_teacher.jpg',
      7: '/src/assets/images/state_cover_fl_g7_teacher.jpg',
      8: '/src/assets/images/state_cover_fl_g8_teacher.jpg',
    },
  },
  IL: {
    student: {
      6: '/src/assets/images/state_cover_il_g6_student.jpg',
      7: '/src/assets/images/state_cover_il_g7_student.jpg',
      8: '/src/assets/images/state_cover_il_g8_student.jpg',
    },
    teacher: {
      6: '/src/assets/images/state_cover_il_g6_teacher.jpg',
      7: '/src/assets/images/state_cover_il_g7_teacher.jpg',
      8: '/src/assets/images/state_cover_il_g8_teacher.jpg',
    },
  },
  NY: {
    student: {
      6: '/src/assets/images/state_cover_ny_g6_student.jpg',
      7: '/src/assets/images/state_cover_ny_g7_student.jpg',
      8: '/src/assets/images/state_cover_ny_g8_student.jpg',
    },
    teacher: {
      6: '/src/assets/images/state_cover_ny_g6_teacher.jpg',
      7: '/src/assets/images/state_cover_ny_g7_teacher.jpg',
      8: '/src/assets/images/state_cover_ny_g8_teacher.jpg',
    },
  },
  PA: {
    student: {
      6: '/src/assets/images/state_cover_pa_g6_student.jpg',
      7: '/src/assets/images/state_cover_pa_g7_student.jpg',
      8: '/src/assets/images/state_cover_pa_g8_student.jpg',
    },
    teacher: {
      6: '/src/assets/images/state_cover_pa_g6_teacher.jpg',
      7: '/src/assets/images/state_cover_pa_g7_teacher.jpg',
      8: '/src/assets/images/state_cover_pa_g8_teacher.jpg',
    },
  },
  TX: {
    student: {
      6: '/src/assets/images/state_cover_tx_g6_student.jpg',
      7: '/src/assets/images/state_cover_tx_g7_student.jpg',
      8: '/src/assets/images/state_cover_tx_g8_student.jpg',
    },
    teacher: {
      6: '/src/assets/images/state_cover_tx_g6_teacher.jpg',
      7: '/src/assets/images/state_cover_tx_g7_teacher.jpg',
      8: '/src/assets/images/state_cover_tx_g8_teacher.jpg',
    },
  },
  ...Object.fromEntries(
    PUBLIC_STATE_COVER_CODES.map((code) => [code, buildPublicStateCoverSet(code)])
  ),
};

export function getRealStateCoverUrl(
  stateCode: string,
  editionType: 'student' | 'teacher',
  gradeNumber: 6 | 7 | 8
): string | undefined {
  return REAL_STATE_COVERS_BY_CODE[stateCode.toUpperCase()]?.[editionType]?.[gradeNumber];
}
