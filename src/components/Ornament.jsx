import { m } from 'framer-motion';
import {
  ornamentContainerVariants,
  ornamentGemVariants,
  ornamentRuleVariants,
} from '../motion/tokens';

/**
 * Centered stationery divider with micro digital node terminals.
 */
export function Ornament() {
  return (
    <m.span
      className="ornament"
      aria-hidden="true"
      variants={ornamentContainerVariants}
    >
      <m.i
        variants={ornamentRuleVariants}
        style={{ transformOrigin: '100% 50%' }}
      />
      <m.b variants={ornamentGemVariants}>✦</m.b>
      <m.i
        variants={ornamentRuleVariants}
        style={{ transformOrigin: '0% 50%' }}
      />
    </m.span>
  );
}
