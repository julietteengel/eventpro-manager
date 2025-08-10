export function applyAdjustment(base, type, value, type_unit) {
    if (type_unit === '%') {
        if (type === 'increase') {
            return base * (1 + value / 100);
        }
        else {
            return base * (1 - value / 100);
        }
    }
    else {
        if (type === 'increase') {
            return base + value;
        }
        else {
            return base - value;
        }
    }
}
//# sourceMappingURL=utils.js.map