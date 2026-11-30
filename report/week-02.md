# Week 02

<!-- Your own reflection on the week, in English, about one A4 page. The points for the week are under "Weekly report"
on the week page in Canvas, and README.md in this folder tells you how to write it. Write your text below this comment;

It is the begining of week 2 and I have just finished the exercise 2-10. I had some problems with the packages, the terminal kept telling me that some files were being changed or reinstalled. This toke me a long time to solve so I feel like I actually didn't pay enough attention in to what I was supposed to learn with this exercise. Therefore I thought I would write down the comparison here:

Where is the if for each path in http-app.js, and what has taken its place in app.js?
- The if for each path in http-app.js controlls the request-method and request-url, only if these are correct the respond will be sent. In app.js the method app.get() is used instead of the if, I think Express is now doing the controll automatically, and that is why we dont need the if anymore.

Where is the 404 in app.js?
- We dont have to write a response for the 404 since Express is handles it automatically if the rquest dosn't match any of the routes.

What does res.json() do that you did in three steps in http-app.js?
- It sets the headers automatically, so we dont have to write it out anymore, and returns the response as a string. So we dont have to use JSON.stringify() anymore.

What did you get from Express that you did not ask for (look at the headers from curl -i)?
- X-Powered-By: Express
- Content-Length: 12
- ETag: W/"c-ZIpqb//9qgutsjuLr5C2Fo3Razo"
- Transfer-Encoding is missing from the http.server.js headers.

Ok, I feel like that helped a lot and I understand better what Express does behind. It is very nice to not having to write everything out anymore.

I just finished exercise 2-20 and I recognised many things such as the route parameters and query string from when I was working on a school-project where Deno was used to create an API. The router and the middlewear was new. 
I came across some formatting problems when doing the npm run check, because I forgot that I was supposed to follow the designated formatting. But I learned that with Prettier I could fix them.

It is the end of week 2. Overall I feel a little bit overwhelmed, there was a lot of new things to learn and a lot of code that I feel like I dont know enough about what it actually does, I understand that everything is needed in the code but I would not be able to write it all myself. The last excersise 2-50 was a good practice since I could not look at any solutions, so I had to think much more and try different ways of writing the code. But I did have to get a lot of help from AI since I got stuck a lot of times. Now afterwards I feel like I understand more in which file I should write which code, but I think that the many files is confusing me. I think I need to process all of the new things to be able to understand it all better.

pictures go in report/img/. -->
