module nts.uk.time {
    export module format {
        
        export type DateFormatId
            = "Short_YMD"               // 2017/4/20
            | "Short_YMDW"              // 2017/4/20(æœ¨)
            | "Short_YM"                // 2017/4
            | "Short_MD"                // 4/20
            | "Short_D"                 // 20
            | "Short_W"                 // æœ¨
            | "Short_MDW"               // 4/20(æœ¨)
            | "Long_YMD"                // 2017å¹´4æœˆ20æ—¥
            | "Long_YMDW"               // 2017å¹´4æœˆ20æ—¥(æœ¨)
            | "Long_YM"                 // 2017å¹´4æœˆ
            | "Long_MD"                 // 4æœˆ20æ—¥
            | "Long_F"                  // 2017å¹´åº¦
            | "Long_JMD"                // å¹³æˆ29å¹´4æœˆ20æ—¥
            | "Long_JM";                // å¹³æˆ29å¹´4æœˆ
        
        export type DateTimeFormatId
            = "DateTime_Short_YMDHMS";  // 2017/4/20ã€€8:39:04
        
        export type DurationHmsFormatId
            = "Time_Short_HMS"          // 105:03:58
        
        export type FormatId = DateFormatId | DateTimeFormatId
            | minutesBased.duration.DurationFormatId
            | minutesBased.clock.ClockFormatId;
        
        let DATE_FORMATS = {
            Short_YMD: "yyyy/M/d",
            Short_YMDW: "yyyy/M/d(D)",
            Short_YM: "yyyy/M",
            Short_MD: "M/d",
            Short_D: "d",
            Short_W: "D",
            Short_MDW: "M/d(D)",
            Long_YMD: "yyyyå¹´Mæœˆdæ—¥",
            Long_YMDW: "yyyyå¹´Mæœˆdæ—¥(D)",
            Long_YM: "yyyyå¹´Mæœˆ",
            Long_MD: "Mæœˆdæ—¥",
            Long_F: "yyyyå¹´åº¦"
        };
        
        export function byId(formatId: FormatId, value: any) {
            switch (formatId) {
                case "Clock_Short_HM":
                case "ClockDay_Short_HM":
                    return minutesBased.clock.create(value).formatById(<any>formatId);
                
                case "Time_Short_HM":
                    return minutesBased.duration.create(value).formatById(<any>formatId);
            
                default:
                    throw new Error("not supported: " + formatId + " of " + value);
            }
        }
        
    }
}