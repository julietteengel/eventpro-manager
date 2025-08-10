// Interfaces comuns para o SDK de pricing
// Enums úteis
export var DateType;
(function (DateType) {
    DateType["HOLIDAY"] = "holiday";
    DateType["WEEKEND"] = "weekend";
    DateType["REGULAR"] = "regular";
})(DateType || (DateType = {}));
export var WeatherCondition;
(function (WeatherCondition) {
    WeatherCondition["SUNNY"] = "sunny";
    WeatherCondition["RAINY"] = "rainy";
    WeatherCondition["CLOUDY"] = "cloudy";
    WeatherCondition["STORMY"] = "stormy";
    WeatherCondition["SNOWY"] = "snowy";
    WeatherCondition["FOGGY"] = "foggy";
})(WeatherCondition || (WeatherCondition = {}));
export var DayType;
(function (DayType) {
    DayType["WEEKDAY"] = "weekday";
    DayType["WEEKEND"] = "weekend";
    DayType["HOLIDAY"] = "holiday";
})(DayType || (DayType = {}));
//# sourceMappingURL=IPricing.js.map