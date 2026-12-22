# Week 03

<!-- Your own reflection on the week, in English, about one A4 page. The points for the week are under "Weekly report"
on the week page in Canvas, and README.md in this folder tells you how to write it. Write your text below this comment;

It is the start of week 3 for me and I just finished with exercise 3-05. The installation of Homebrew and MariaDB went well, the instructions were pretty clear so it was easy to follow. This is going to be my first time working with a "real" database and I hope to learn a lot. Before I have only been working with JS-files with objects as databases.

I just finished excercise 3-10 and I feel like I get the practice of how it works, many new commands to learn but they are all pretty straight forward about what they do.

I found exercise 3-30 quite challenging since a lot of new code was introduced. I learned that I use mysql2 to make it possible for JS to communicate with the database and that .env contains the database credentials, therefore this file should not be commited to git. I was able to complete the exercise by following the instructions but I feel like I dont really get the grip of what I've done here. I am feeling a bit frustrated because I really try to learn throughout the exercise but I end up feeling overwhelemed when reaching the second half of the exercise.

Now I have finished the last exercise of week 3 (3-35) and I feel like the amount of new things in this exercise was just right for me to not feel overwhelmed. It was nice to create an interface and I feel like the previous code made more sense to me now. I understand that the SQL is in 3-30/film.js as I wrote in the previous exercise and the command I wrote in thsi exercise turns the informations into readable text in the terminal.

I will now go through the points from this week to see if I understood everything correctly.

Tables and keys: what did the foreign key stop you from doing, and why is that good? What happens with an UPDATE or DELETE without a WHERE?
- The FK stops me from adding a film with a director that does not exist.
- Without a WHERE, UPDATE changes all rows in the table and DELETE deletes all rows in the table.

create.sql: why keep the tables and the data in a file, and why does it start with DROP TABLE?
- Because it contains the instruction on how to create the tables and how to put in the data, it makes it easier to recreate the database.
- DROP TABLE removes the existing table so that we can create it from scratch again.

Asynchronous code: why did line 2 come before line 3 in callback.js? What do you get when you forget await?
- Because asynchronous code allows the program to continue while waiting for an operation to finish. Line 2 was waiting for the operation and in the meanwhile the program run line 3.

Placeholders: what happened with 0 OR 1=1 in 3-30, with and without a ??


The terminal program: why is the SQL in a module of its own, and not in the commands? What does a command in 3-35 have in common with a route in week 2?

What is your most important insight (TIL, Today I Learned) from the week? 

pictures go in report/img/. -->
