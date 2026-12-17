Models need numbers. Categories aren't numbers.

A recruitment agency wants to predict salaries for 3,000 job adverts. Most columns are words: region, contract type, seniority, job title. How do we turn them into numbers?

→ Just numbering them (North East = 1, London = 2…) invents an order that isn't there. The model treats London as "between" the North East and the North West
→ Numbering is fine when the order is real: junior, mid, senior → 1, 2, 3 (ordinal encoding)
→ For categories with no order, give each one its own 0/1 column (one-hot encoding). Here the typical salary error fell from £5,670 to £4,820
→ Job title has 119 values, and 63 of them have fewer than 10 adverts. Target encoding replaces each title with its average salary. Adding it brought the error down to £3,300
→ Fit those averages on training data only, or the column leaks the answer. Here the leaky version made the test error look £120 better than it really was. Pull rare titles towards the overall average too
→ Plan for categories you've never seen: a new job title needs a default, such as the overall average

Illustrative data. Built with scikit-learn's OneHotEncoder and TargetEncoder.

#MachineLearning #DataScience #FeatureEngineering #Recruitment #MLEngineering #Apprenticeship
