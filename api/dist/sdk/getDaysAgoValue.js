import { applyAdjustment } from "./utils";
export const getDaysAgoValue = (daysAgo) => {
    if (!daysAgo || daysAgo.length === 0)
        return 1;
    const total = daysAgo.reduce((acc, curr) => {
        return applyAdjustment(acc, curr.type, curr.value, curr.type_unit);
    }, 0);
    return total;
};
//# sourceMappingURL=getDaysAgoValue.js.map