import dayjs from "dayjs";

export const getCurrentDT = () => {
    return dayjs().format('YYYY-MM-DD HH:mm:ss')
}

export const compareDateTime = (dt1, dt2, compareType = 'same') => {
    switch (compareType) {
        case 'same':
            return dayjs(dt1).isSame(dt2); 
        case 'after':
            return dayjs(dt1).isAfter(dt2); 
        case 'before':
            return dayjs(dt1).isBefore(dt2); 
        default:
            return dayjs(dt1).isSame(dt2); 
    }
}