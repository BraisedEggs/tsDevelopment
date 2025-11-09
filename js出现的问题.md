# TS就是静态类型检查

## 不清不楚数据类型

如果数据类型过多的情况下 我们在调用的时候不知道数据类型就调用 那么js不会报错 但是运行结果有问题

``` JavaScript
    let welCome = 'hello'
    welCome()
    这里就是把welCome当成函数去调用   js不对报错 但是运行结果有问题
```

## 有漏洞的逻辑

出现一些逻辑我们缺少的判断 导致逻辑出现漏洞

``` JavaScript
    const str = Date.now() % 2 ? '奇数' ： '偶数'
    if (str !== '奇数') {
        console.log('不等于奇数')
    } else if (str === '偶数') {
        console.log('等于奇数')
    }
    在这儿就会出现  str等于奇数的情况  会导致else if (str === '偶数') 这一步永远不会成立
    
```

## 访问不存在的属性

在处理数据中运用了不存在的属性

``` JavaScript
    const obj = {width： 100, height: 100}
    const area = obj.width * obj.come
    come 是存在的属性 js不会报错
``` 

## 低级的拼写错误

拼写错误
纯js不靠插件很难发现

