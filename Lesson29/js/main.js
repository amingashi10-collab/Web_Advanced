var programmingLanguages = [ 'Java Script' , 'Python', 'PHP']

console.log(programmingLanguages);

console.log(programmingLanguages[0]);

programmingLanguages.push('Java');
console.log(programmingLanguages);

programmingLanguages.pop('');
console.log(programmingLanguages);

programmingLanguages.unshift('');
console.log(programmingLanguages);

programmingLanguages.shift('');
console.log(programmingLanguages);

programmingLanguages.slice('0, 2 ."Ruby');
console.log(programmingLanguages);

console.log(Math.random()*5);

console.log(Math.floor(Math.random()*5));

var students = ["Amin","Latif"];

var [s1,s2] = students;

console.log(s1);

console.log(s2);

var places = ["London","Berlin","New York","Paris"]

var [firstPlace, , SecondPlace] = places;


console.log(FirstPlace);

console.log(SecondPlace);

var number = [1,2,3,4,5,6,7,8]

var [first,second,...otherNumbers] = number;

console.log(first);

console.log(second)

console.log(otherNumbers,toString());