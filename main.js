// This is my age

var myAge = 28;

// This is the early years variable

var earlyYears = 2;

earlyYears *= 10.5;

// This is my age minus the first two years

var laterYears = Math.min(myAge - 2);

// This is the dog years calculated for later years

laterYears *= 4;

// This is my age in dog years

var myAgeInDogYears = Math.min(earlyYears + laterYears);

// This is changing my name to lowercase

var myName = 'Aubrey' .toLowerCase();

// This is a sentence stating my name and my age in dog years

console.log(`My name is ${myName}. I am ${myAge} years old in human years which is ${myAgeInDogYears} years old in dog years.`);
