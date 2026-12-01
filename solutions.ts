const multiplyValue = (value: number, multiplier?: number): number => {
    if (multiplier === undefined) {
        multiplier = 2;
    }
    return value * multiplier;
};

const processInput = (value: string | number | boolean): string | number =>
    typeof value === "string" ? value.trim().toLowerCase() : typeof value === "number" ? value * 10 : value ? "Active" : "Inactive";

const formatCoordinate = (coordinate: readonly [number, number, string]): string => {
    const [latitude, longitude, locationName] = coordinate;
    return `Location: ${locationName} (${latitude}, ${longitude})`;
};

const concatenateArrays = <T>(...arrays: T[][]): T[] => {
    return arrays.reduce((acc, curr) => [...acc, ...curr], [] as T[]);
};

interface Course {
    title: string;
    students: number;
    isPublished: boolean;
}
const getPopularCourses = (courses: Course[], minStudents: number): Course[] => {
    return courses.filter((course: Course): boolean => {
        return course.isPublished === true && course.students >= minStudents;
    });
};

const pluckValues = <T, K extends keyof T>(items: T[], key: K): T[K][] => {
    return items.map((item: T): T[K] => item[key]);
};

class Employee {
    constructor(
        protected name: string,
        private baseSalary: number
    ) { }

    getDetails(): string {
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
    }
}
class Manager extends Employee {
    constructor(
        name: string,
        baseSalary: number,
        private department: string
    ) {
        super(name, baseSalary);
    }

    getRoleInfo(): string {
        return `Manager of ${this.department}: ${this.name}`;
    }
}

const validateAgeAsync = (age: number): Promise<string> => new Promise((resolve, reject) => {
    if (age < 18) {
        reject(new Error("Access Denied: Must be 18 or older"));
        return;
    }
    setTimeout(() => resolve("Access Granted"), 1000);
});