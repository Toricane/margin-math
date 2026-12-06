'use strict';

// Pluggable Visual Primitive Registry (cartesian, bob-walk, parallel-perp, algebra-steps,
// and future Ch 2-8 primitives like triangle, area-model, number-line, sequence-hops).
(function (MM) {
  const registry = new Map();

  MM.registerVisual = (type, factory) => {
    registry.set(type, factory);
  };

  MM.hasVisual = (type) => registry.has(type);

  MM.createVisual = (type, container, spec, callbacks = {}) => {
    const factory = registry.get(type);
    if (!factory) {
      throw new Error(`Unknown Margin Math visual primitive: "${type}"`);
    }
    return factory(container, spec, callbacks);
  };
})(window.MM);
