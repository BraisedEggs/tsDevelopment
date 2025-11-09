// const person = {
//     name: '李四',
//     age: 18
// }
// console.log(`我叫${person.name}，我今年${person.age}岁了`)
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
function Demo(target, propertyKey) {
    console.log(target, propertyKey);
    if (typeof target === "function") {
        console.log(`静态属性装饰器：${String(propertyKey)}`);
    }
    else {
        console.log(`实例属性装饰器：${String(propertyKey)}`);
    }
}
function State(target, propertyKey) {
    let value;
    Object.defineProperty(target, propertyKey, {
        get() {
            return value;
        },
        set(newVal) {
            console.log(`${propertyKey}的最新值为：${newVal}`);
            value = newVal;
        },
    });
}
class Person {
    constructor(name, age, school) {
        this.name = name;
        this.age = age;
        Person.school = school;
    }
    speak() {
        console.log("讲话");
    }
}
__decorate([
    Demo
], Person.prototype, "name", void 0);
__decorate([
    State
], Person.prototype, "age", void 0);
__decorate([
    Demo
], Person, "school", void 0);
const p = new Person("Tom", 19, "阳光小学");
export {};
//# sourceMappingURL=index.js.map