const person = {
    name: '李四',
    age: 18
}
console.log(`我叫${person.name}，我今年${person.age}岁了`)

let a: string
a = 'hello'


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
const enum Direction {
    Up,
    Down,
    Left,
    Right
}

// function getDirection(direction: Direction): void {
//     console.log(direction)
// }

console.log(Direction.Up)


// type的联合类型
type Area = {
    width: number
    Height: number
}

type Address = {
    num: number,
    room: string
}

type House = Area & Address

const house: House = {
    width: 100,
    Height: 100,
    num: 10,
    room: '111'
}


console.log(house)


type  fn = () => void

const fn1: fn = () => {
    return '90'
}

class Person {
    name: string

    age: number

    constructor(name: string, age: number) {
        this.name = name
        this.age = age
    }
}

class Student extends Person {
    classNum: string

    constructor(name: string, age: number, classNum: string) {
        super(name, age)
        this.classNum = classNum
    }

}

// 抽象类

abstract class Package {
    // 构造方法
    protected constructor(public weight: number) {
    }

    // 抽象方法
    abstract calculate(): number

    // 具体方法
    printPackage() {
        console.log(`包裹重量为: ${this.weight}kg,运费为: ${this.calculate()}元`);
    }
}

// 标准包裹
class StandardPackage extends Package {
    constructor(weight: number,
                public unitPrice: number // 每公⽄的固定费率
    ) {
        super(weight)
    }

    // 实现抽象⽅法:计算运费
    calculate(): number {
        return this.weight * this.unitPrice;
    }
}

// 特快包裹
class ExpressPackage extends Package {
    constructor(weight: number,
                private unitPrice: number, private additional: number // 超出10kg以后的附
    ) {
        super(weight)
    }

    // 实现抽象⽅法:计算运费
    calculate(): number {
        if (this.weight > 10) {
            // 超出10kg的部分,每公⽄多收additional对应的价格
            return 10 * this.unitPrice + (this.weight - 10) * this.additional
        } else {
            return this.weight * this.unitPrice;
        }
    }
}

const newPackage = new StandardPackage(10, 5)
newPackage.printPackage()


// interface PersonInterface {
//     name: string;
//     age: number;
//
//     speak(n: number): void;
// }

// class PersonInterface implements PersonInterface {
//     constructor(public name: string, public age: number) {
//     }
//     speak(n: number) {
//         console.log(`你好，我叫${this.name}，我的年龄是${this.age}`);
//     }
// }

// 接口合并
interface personInterface {
    name: string
    age: number
}

interface personInterface {
    grade: string
}

const personInterface: personInterface = {
    name: '111',
    age: 19,
    grade: '11'
}


interface fly {
    fly: () => void
}

interface swim {
    swim: () => void
}

class Duck implements fly, swim {
    constructor() {
    }

    fly() {
        console.log('fly')
    }

    swim() {
        console.log('swim')
    }
}

const duck = new Duck()
duck.fly()


// 泛型函数
function logData<T>(data: T) {
    console.log(data)
}

logData<number>(100)
logData<string>('string')

