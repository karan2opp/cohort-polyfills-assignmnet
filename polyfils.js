Array.prototype.myFlat = function(depth = 1){
  if(this == null){
    throw new TypeError("Cannot read property of null or undefined");
  }

  const obj = Object(this);
  const length = obj.length;
  let result = [];

  for(let i = 0; i < length; i++){
    if(!(i in obj)) continue;

    const el = obj[i];

    if(Array.isArray(el) && depth > 0){
      result = result.concat(el.myFlat(depth - 1));
    }else{
      result.push(el);
    }
  }

  return result;
};




Array.prototype.myMap = function(callback, thisArg) {

  
  if (this == null) {
    throw new TypeError("Cannot read property of null or undefined");
  }

  
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }

  
  const obj = Object(this);

  
  const len = obj.length >>> 0;

  
  const result = new Array(len);

  
  for (let i = 0; i < len; i++) {

    
    if (i in obj) {
      result[i] = callback.call(thisArg, obj[i], i, obj);
    }
  }

  return result;
};


Array.prototype.myFilter = function(callback, thisArg){

  if(this == null){
    throw new TypeError("Cannot read property of null or undefined");
  }

  if(typeof callback !== "function"){
    throw new TypeError(callback + " is not a function");
  }

  const obj = Object(this);
  const len = obj.length >>> 0;

  const result = [];

  for(let i=0;i<len;i++){
    if(i in obj){
      if(callback.call(thisArg, obj[i], i, obj)){
        result.push(obj[i]);
      }
    }
  }

  return result;
};



Array.prototype.myReduce=function(callback,initialvalue){

  if(this == null){
    throw new TypeError("Cannot read property of null or undefined");
  }

  if(typeof callback !== "function"){
    throw new TypeError(callback + " is not a function");
  }

  const obj = Object(this);
  const len = obj.length >>> 0;
  let acc;
  let i=0;
  if(arguments.length>=2){
     acc=initialvalue;
  }else{
    while(i<len && !(i in obj)){
      i++;
    }
    if(i>=len)throw new TypeError("Reduce of empty array with no initial value");
    acc=obj[i++]
  }
    for(; i < len; i++){
    if(i in obj){
      acc = callback(acc, obj[i], i, obj);
    }
  }

  return acc;
}

