#### 1) What is the difference between var, let, and const?
var--> পুনরায় ঘোষণা ও মান পরিবর্তন করা যায়।
ES6 আসার আগে   var ব্যবহার করা হতো ।
এটি ভেরিয়েবল ডিক্লিয়ার  পুরাতন পদ্ধতি। 
Re-declare করা যায়।
Re-assign করা যায়।


let--> ES6 থেকে এসেছে।
মান পরিবর্তন করা যায়, কিন্তু পুনরায় ঘোষণা করা যায় না।
Block scoped: {} এর ভিতরে কাজ করে।
মান পরিবর্তন করা যায়, কিন্তু পুনরায় ঘোষণা করা যায় না।
Re-assign করা যায়।
Re-declare করা যায় না । 



const --> স্থায়ী মানের জন্য ব্যবহার হয়।
Block scoped।
একবার মান দিলে আর পরিবর্তন করা যায় না।
Re-declare করা যায় না।
Re-assign করা যায় না।





#### 2) What is the difference between map(), forEach(), and filter()? 
forEach() --> forEach হলো JavaScript-এর একটি Array method । এটি লুপ করার জন্য ব্যবহার করা হয় । এটি কোন কিছু রিটার্ন করে না।

map()--> এটি array method । এটি  array প্রতিটি উপাদান উপর ফাংশন চালিয়ে নতুন array return  করে ।
forEach() কোন কিছু রিটার্ন করে না । কিন্তু map()নতুন array return  করে।

find()--> এটি array method। অ্যারের মধ্যে থেকে প্রথম উপাদানটি খুঁজে বের করে যা নির্দিষ্ট শর্ত পূরণ করে। এটি একটি মাত্র মান রিটার্ন করে। 

#### 3) What are arrow functions in ES6?
Arrow function হলো  ফাংশন লেখার শর্টকাট সিনট্যাক্স যা ES6 এ একটি নতুন ফাংশন লেখার পদ্ধতি ।
Anonymous function হিসেবে ব্যবহার করা যায়।
const square = x => x * x;


#### 4) How does destructuring assignment work in ES6?
Destructuring assignment হলো array বা object এর ভ্যালুগুলোকে সহজে আলাদা ভ্যারিয়েবলে নেওয়া যায়।
const numbers = [1, 2, 3];
const [a] = numbers;

a variable মান 1 
#### 5) Explain template literals in ES6. How are they different from string concatenation?
Template literals  ES6-এ নতুন পদ্ধতি।
tamplate literls `` ব্যবহার করে  sting মধ্যে এক্সপ্রেশন ব্যবহার করা যায় . ${}  এর ভিত্তর যেকোন ভেরিয়েবল এক্সপ্রেশন পাঠান যায় ।ডাইনামিক ডেটা ডাইনামিক ডেটা বা ভ্যারিয়েবল স্ট্রিংয়ের মধ্যে যোগ করা অনেক সহজ হয়ে যায়।
 শুধু sting   কনকেট + ব্যবহার করতে হয় ।  যার কারণে অনেক বড় লাইন কোড হয় যাকোডের Readability  কমায় ।