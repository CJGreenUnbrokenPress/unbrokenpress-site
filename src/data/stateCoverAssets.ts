/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export interface StateRealCoverSet {
  student: Record<6 | 7 | 8, string>;
  teacher: Record<6 | 7 | 8, string>;
}

/**
 * Verified real rendered front covers (cropped strictly to 8.5"x11" trim area
 * from official print CMYK cover wraps) for Arizona + all 6 Wave 1 Top States
 * (CA, FL, IL, NY, PA, TX) = 42 real codified print covers live.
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
};

export function getRealStateCoverUrl(
  stateCode: string,
  editionType: 'student' | 'teacher',
  gradeNumber: 6 | 7 | 8
): string | undefined {
  return REAL_STATE_COVERS_BY_CODE[stateCode.toUpperCase()]?.[editionType]?.[gradeNumber];
}
