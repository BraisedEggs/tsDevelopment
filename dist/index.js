const person = {
    name: '李四',
    age: 18
};
console.log(`我叫${person.name}，我今年${person.age}岁了`);
let a;
a = 'hello';
// js
// string
// number
// null
// undefined
// boolean
// object Function  Array  Error Date
// bigint
// symbol
//
// ts
// any
// unknown
// never
// tuple
// enum
// void
//
// type
// interface
// 方向
// 数值枚举
// enum Direction {
//     Up,
//     Down,
//     Left,
//     Right
// }
// 字符串枚举  ===>丢失映射
// enum Direction {
//     Up = 'Up',
//     Down = 'Down',
//     Left = 'Left',
//     Right = 'Right'
// }
// 常量枚举
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
// function getDirection(direction: Direction): void {
//     console.log(direction)
// }
console.log(Direction.Up);
const house = {
    width: 100,
    Height: 100,
    num: 10,
    room: '111'
};
console.log(house);
const fn1 = () => {
    return '90';
};
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
class Student extends Person {
    constructor(name, age, classNum) {
        super(name, age);
        this.classNum = classNum;
    }
}
// 抽象类
class Package {
    // 构造方法
    constructor(weight) {
        this.weight = weight;
    }
    // 具体方法
    printPackage() {
        console.log(`包裹重量为: ${this.weight}kg,运费为: ${this.calculate()}元`);
    }
}
// 标准包裹
class StandardPackage extends Package {
    constructor(weight, unitPrice // 每公⽄的固定费率
    ) {
        super(weight);
        this.unitPrice = unitPrice;
    }
    // 实现抽象⽅法:计算运费
    calculate() {
        return this.weight * this.unitPrice;
    }
}
// 特快包裹
class ExpressPackage extends Package {
    constructor(weight, unitPrice, additional // 超出10kg以后的附
    ) {
        super(weight);
        this.unitPrice = unitPrice;
        this.additional = additional;
    }
    // 实现抽象⽅法:计算运费
    calculate() {
        if (this.weight > 10) {
            // 超出10kg的部分,每公⽄多收additional对应的价格
            return 10 * this.unitPrice + (this.weight - 10) * this.additional;
        }
        else {
            return this.weight * this.unitPrice;
        }
    }
}
const newPackage = new StandardPackage(10, 5);
newPackage.printPackage();
const personInterface = {
    name: '111',
    age: 19,
    grade: '11'
};
class Duck {
    constructor() {
    }
    fly() {
        console.log('fly');
    }
    swim() {
        console.log('swim');
    }
}
const duck = new Duck();
duck.fly();
// 泛型函数
function logData(data) {
    console.log(data);
}
logData(100);
logData('string');
export {};
//# sourceMappingURL=index.js.map