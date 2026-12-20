// Maps every AMC 8 skillId to its recommended Grade Level (4 to 8)
// based on US elementary/middle-school prerequisites and AMC 8 scaffolding.
export const SKILL_GRADE_MAP = {
  // ===== Grade 4 · Seedlings (whole numbers, money, equal sharing, area, visual patterns, logic) =====
  arith_order_ops: 4,
  arith_chained_ratio: 4,
  arith_equal_split: 4,
  arith_garden_harvest: 4,
  arith_sandwich_budget: 4,
  nt_units_subtraction: 4,
  nt_missing_square_sum: 4,
  nt_dice_product_div: 4,
  geo_nested_squares: 4,
  geo_three_rectangles: 4,
  geo_tilted_grid_logo: 4,
  cp_branching_amounts: 4,
  alg_age_sum: 4,
  logic_hex_dot_pattern: 4,
  logic_train_seating: 4,

  // ===== Grade 5 · Explorers (fractions, decimals, percents, factors, 3D cubes, Venn, calendars) =====
  arith_fraction_decimal: 5,
  arith_fraction_percent: 5,
  arith_linear_growth: 5,
  arith_order_fractions: 5,
  arith_min_test_score: 5,
  arith_successive_percent: 5,
  nt_ordered_triple_product: 5,
  nt_two_digit_palindromes: 5,
  geo_iced_cake_cube: 5,
  cp_no_adjacent_pair: 5,
  cp_increasing_digits: 5,
  cp_venn_only_one: 5,
  alg_ratio_multiple: 5,
  alg_coin_extremes: 5,
  logic_pasta_bites: 5,
  logic_calendar_coupons: 5,

  // ===== Grade 6 · Builders (proportions, rates, prime factorization, coordinates, linear eqs) =====
  arith_proportion_sample: 6,
  arith_unit_rate: 6,
  arith_halving_cooling: 6,
  nt_factorial_equation: 6,
  nt_divisors_of_divisors: 6,
  nt_double_factorial_units: 6,
  nt_cryptarithm_repeat: 6,
  geo_coord_triangle_area: 6,
  geo_lines_hit_rect: 6,
  cp_add_socks_prob: 6,
  alg_custom_operation: 6,
  alg_equally_spaced: 6,
  alg_tank_step_sum: 6,
  alg_percent_relation: 6,

  // ===== Grade 7 · Challengers (sectors, Catalan, gap method, parity, systems, telescoping) =====
  arith_telescoping_prod: 7,
  nt_flippy_div15: 7,
  nt_grid_multiples_cover: 7,
  geo_concentric_sector: 7,
  geo_midpoint_quad: 7,
  geo_tape_roll: 7,
  cp_stair_hops_catalan: 7,
  cp_beekeeper_gaps: 7,
  cp_chess_kings_grid: 7,
  cp_min_overlap_sets: 7,
  alg_count_positive_blanks: 7,
  alg_four_pairwise_avg: 7,
  logic_tiling_parity: 7,

  // ===== Grade 8 · AMC 8 Masters (Pythagorean, 3D solids, special triangles, inclusion-exclusion) =====
  arith_simpsons_paradox: 8,
  geo_semicircle_rect: 8,
  geo_cube_equilateral: 8,
  geo_two_mountains: 8,
  geo_tiled_square_border: 8,
  geo_grid_line_cells: 8,
  cp_awards_surjection: 8,
  cp_cricket_hops: 8,
  cp_airplane_seats: 8,
  alg_ratio_transfer: 8,
  logic_doubling_trees: 8,
  logic_collatz_backwards: 8,
  logic_bus_catchup: 8,
};

export function getGradeForSkill(skillId, fallbackDifficulty = 'easy') {
  if (SKILL_GRADE_MAP[skillId]) return SKILL_GRADE_MAP[skillId];
  if (fallbackDifficulty === 'easy') return 4;
  if (fallbackDifficulty === 'medium') return 6;
  return 8;
}
