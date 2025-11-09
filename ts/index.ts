// const person = {
//     name: '李四',
//     age: 18
// }
// console.log(`我叫${person.name}，我今年${person.age}岁了`)

// let a: string
// a = 'hello'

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
// const enum Direction {
//     Up,
//     Down,
//     Left,
//     Right
// }

// function getDirection(direction: Direction): void {
//     console.log(direction)
// }

// console.log(Direction.Up)

// type的联合类型
// type Area = {
//     width: number
//     Height: number
// }

// type Address = {
//     num: number,
//     room: string
// }

// type House = Area & Address

// const house: House = {
//     width: 100,
//     Height: 100,
//     num: 10,
//     room: '111'
// }

// console.log(house)

// type  fn = () => void

// const fn1: fn = () => {
//     return '90'
// }

// class Person {
//     name: string

//     age: number

//     constructor(name: string, age: number) {
//         this.name = name
//         this.age = age
//     }
// }

// class Student extends Person {
//     classNum: string

//     constructor(name: string, age: number, classNum: string) {
//         super(name, age)
//         this.classNum = classNum
//     }

// }

// 抽象类

// abstract class Package {
//     // 构造方法
//     protected constructor(public weight: number) {
//     }

//     // 抽象方法
//     abstract calculate(): number

//     // 具体方法
//     printPackage() {
//         console.log(`包裹重量为: ${this.weight}kg,运费为: ${this.calculate()}元`);
//     }
// }

// 标准包裹
// class StandardPackage extends Package {
//     constructor(weight: number,
//                 public unitPrice: number // 每公⽄的固定费率
//     ) {
//         super(weight)
//     }

//     // 实现抽象⽅法:计算运费
//     calculate(): number {
//         return this.weight * this.unitPrice;
//     }
// }

// 特快包裹
// class ExpressPackage extends Package {
//     constructor(weight: number,
//                 private unitPrice: number, private additional: number // 超出10kg以后的附
//     ) {
//         super(weight)
//     }

//     // 实现抽象⽅法:计算运费
//     calculate(): number {
//         if (this.weight > 10) {
//             // 超出10kg的部分,每公⽄多收additional对应的价格
//             return 10 * this.unitPrice + (this.weight - 10) * this.additional
//         } else {
//             return this.weight * this.unitPrice;
//         }
//     }
// }

// const newPackage = new StandardPackage(10, 5)
// newPackage.printPackage()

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
// interface personInterface {
//     name: string
//     age: number
// }

// interface personInterface {
//     grade: string
// }

// const personInterface: personInterface = {
//     name: '111',
//     age: 19,
//     grade: '11'
// }

// interface fly {
//     fly: () => void
// }

// interface swim {
//     swim: () => void
// }

// class Duck implements fly, swim {
//     constructor() {
//     }

//     fly() {
//         console.log('fly')
//     }

//     swim() {
//         console.log('swim')
//     }
// }

// const duck = new Duck()
// duck.fly()

// 泛型函数
// function logData<T>(data: T) {
//     console.log(data)
// }

// logData<number>(100)
// logData<string>('string')

/**
 * 装饰器
 */

// interface personInterface {
//     name:string
//     age:number
// }

// type PersonConstructor = new (name: string, age: number) => Person;

// function Demo(target:PersonConstructor){
//     console.log('Demo')
// }
// // @Demo === Demo(Person)
// @Demo
// class Person implements personInterface {
//     public name : string
//     public age : number
//     constructor(name:string , age: number){
//         this.name = name
//         this.age = age
//     }
// }

/** */
// interface personInterface {
//     name:string
//     age:number
// }

// type constructorFunction = new (...args: any[]) => {}

// function CustomToString (target:constructorFunction) {
// target.prototype.toString = function(){
//     return JSON.stringify(this)
// }
// }

// @CustomToString
// class Person implements personInterface {
//     public name : string
//     public age : number
//     constructor(name:string , age: number){
//         this.name = name
//         this.age = age
//     }
// }

// const personInfo = new Person('Tom',19)
// console.log(personInfo.toString())

/**
 * 需求:设计一个 LogTime 装饰器，可以给实例添加一个属性，用于记录实例对象的创建时间，再添加-个方法用于读取创建时间。
 */

/* interface personInterface {
    name: string;
    age: number;
}

// 定义装饰器要添加的成员类型
interface Person {
    getCurrentTime(): string;
}

interface WithCurrentTime  {
    createTime: Date;

}

// 修正构造函数类型（更精确，关联实例类型）
type Constructor<T = {}> = new (...args: any[]) => T;

// 装饰器返回“原始类 + 新增成员”的增强类型
function LogTime<T extends Constructor>(target: T) {
    return class extends target implements WithCurrentTime {
        public createTime: Date;
        constructor(...args: any[]) {
            super(...args); // 传递参数给父类
            this.createTime = new Date();
        }
        getCurrentTime() {
            return `创建时间${this.createTime}`;
        }
    };
}

// 被装饰的类，实现基础接口
@LogTime
class Person implements personInterface {
    public name: string;
    public age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

// 此时 TypeScript 会自动推断 personInfo 包含所有成员（name/age/createTime/getCurrentTime）
const personInfo = new Person('Tom', 19);

// 运行时正常打印
console.log(personInfo.getCurrentTime()); 
console.log(personInfo); 

 */
/**
 * 需求:定义一个 LogInfo 类装饰器工厂，实现 Person 实例可以调用到 introduce 方法，且 introduce中输出内容的次数，由 LogInfo 接收的参数决定
 */
/* 
interface personInterface {
  name: string;
  age: number;
  speak: () => void;
}

interface addInterface {
  introduce: () => void;
}

type Constructor<T = {}> = new (...args: any[]) => T;

// 带参数的装饰器工厂
function LogInfo(n: number) {
  return function LogInfo<T extends Constructor>(target: T) {
    // 动态添加带参数的 introduce 方法
    target.prototype.introduce = function () {
      for (let i = 0; i <= n; i++) {
        // 循环 n+1 次（i从0到n）
        console.log(`名字${this.name}，年龄${this.age}`);
      }
    };
  };
}

// 声明合并：让 Person 类关联 addInterface
interface Person extends addInterface {}

@LogInfo(2) // 传入参数 2，会打印 3 次（0、1、2）
class Person implements personInterface {
  public name: string;
  public age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  speak() {
    console.log("讲话");
  }
}

const personInfo = new Person("Tom", 19);

console.log(personInfo); // 打印实例对象
personInfo.introduce(); // 调用方法（加括号），执行循环打印

 */

//装饰器
/* function test1(target:Function) {
  console.log('test1')
}
//装饰器工厂
function test2() {
  console.log('test2工厂')
  return function (target:Function) { 
    console.log('test2')
  }
}
//装饰器工厂
function test3() {
  console.log('test3工厂')
  return function (target:Function) { 
    console.log('test3')
  }
}
//装饰器
function test4(target:Function) {
  console.log('test4')
}

@test1
@test2()
@test3()
@test4
class Person { }


  控制台打印：
    test2工厂
    test3工厂
    test4
    test3
    test2
    test1

 */

// interface personInterface {
//   name: string;
//   age: number;
//   school?: string;
//   speak: () => void;
// }
// /*
//   参数说明：
//     ○ target: 对于静态属性来说值是类，对于实例属性来说值是类的原型对象。
//     ○ propertyKey: 属性名。
// */
// function Demo(target: object, propertyKey: string) {
//   console.log(target, propertyKey);
//   if (typeof target === "function") {
//     console.log(`静态属性装饰器：${String(propertyKey)}`);
//   } else {
//     console.log(`实例属性装饰器：${String(propertyKey)}`);
//   }
// }

// class Person implements personInterface {
//   @Demo public name: string;
//   @Demo public age: number;
//   @Demo static school: string;
//   constructor(name: string, age: number, school: string) {
//     this.name = name;
//     this.age = age;
//     Person.school = school;
//   }
//   speak() {
//     console.log("讲话");
//   }
// }
// const p = new Person("Tom", 19, "阳光小学");
// console.log(p.name); // Tom
// console.log(Person.school); // 阳光小学

interface personInterface {
  name: string;
  age: number;
  school?: string;
  speak: () => void;
}
function Demo(target: object, propertyKey: string) {
  console.log(target, propertyKey);
  if (typeof target === "function") {
    console.log(`静态属性装饰器：${String(propertyKey)}`);
  } else {
    console.log(`实例属性装饰器：${String(propertyKey)}`);
  }
}

function State(target: object, propertyKey: string) {
  let value: any;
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

class Person implements personInterface {
  @Demo public name: string;
  @State public age: number;
  @Demo static school: string;
  constructor(name: string, age: number, school: string) {
    this.name = name;
    this.age = age;
    Person.school = school;
  }
  speak() {
    console.log("讲话");
  }
}
const p = new Person("Tom", 19, "阳光小学");