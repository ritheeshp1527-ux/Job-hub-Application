# JobHub - React Frontend

## Overview
Single-page Job Portal UI built with React. Layout follows a three-column template:
- Left: Filters
- Middle: Job list
- Right: Job details

Features:
- Fetch jobs from `https://jsonfakery.com/jobs`
- Role switch: Recruiter / Job Seeker
- Recruiter: Post / Edit / Delete jobs (saved to localStorage)
- Job Seeker: Search, Filter, View details, Apply (applications saved locally)
- Search, filter by type/location/experience, and sort

## Run
1. `npx create-react-app jobhub`  
2. Replace `src/` with the files provided.  
3. `npm start`
