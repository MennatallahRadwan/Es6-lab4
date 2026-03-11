var person = {
    name: "menna",
    age: 24,
    address: "234st",


}

var handler = {
    //target = obj = person
    get(target, prop) {
        if (target.hasOwnProperty(prop)) {
            return target[prop];
        }
        else {
            throw "Undefined Property"
        }
    },

    set(target, prop, value) {
        if (target.hasOwnProperty(prop)) {
            if (prop == "name") {
                if (/^[a-zA-Z]{7}$/.test(value)) {
                    target[prop] = value;
                }
                else {
                    throw "name must be a string of 7 character"
                }
            }
            else if (prop == "age") {
                if (typeof value == "number" && value >= 25 && value <= 60) {
                    target[prop] = value;
                }
                else {
                    throw "age must be a numeric value between 25 & 60"
                }
            }

            else if (prop == "address") {
                if (typeof value == "string") {
                    target[prop] = value;
                }
                else {
                    throw "adress must be a string"
                }

            }

        }
        else {
            throw "property not allowed"

        }

    }

}

var myProxy = new Proxy(person, handler);


/////////////// test /////////////// 

console.log(myProxy.name)
// console.log(myProxy.name="mennnnnaaaaaaaa");
// console.log(myProxy.name="men2345");
console.log(myProxy.age);
// console.log(myProxy.age=20);
// console.log(myProxy.age="20");
console.log(myProxy.address);
// console.log(myProxy.address=2567);

