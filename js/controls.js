export function movementControls(racer, keys) {
  const x = Number.isFinite(keys.moveX) ? Math.max(-1, Math.min(1, keys.moveX)) : 0;
  const forward = Number.isFinite(keys.moveForward) ?
    Math.max(-1, Math.min(1, keys.moveForward)) : 0;
  const magnitude = Math.hypot(x, forward);
  if (magnitude > 0) {
    racer.yaw = Math.atan2(x, forward);
    return {
      forward: Math.min(1, magnitude),
      turn: 0,
      directional: true,
    };
  }
  return {
    forward: Number(Boolean(keys.w)) - Number(Boolean(keys.s)),
    turn: Number(Boolean(keys.a)) - Number(Boolean(keys.d)),
    directional: false,
  };
}
