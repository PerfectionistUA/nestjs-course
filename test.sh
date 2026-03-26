#!/bin/bash

curl "http://localhost:3001/api/v1/users?page=1&limit=10"
echo -e "\n------------------"

curl "http://localhost:3001/api/v1/groups"
echo -e "\n------------------"

curl "http://localhost:3001/api/v1/users/1"
echo -e "\n------------------"

curl "http://localhost:3001/api/v1/users/lastname/Petrenko?page=1&limit=10"
echo -e "\n------------------"

curl "http://localhost:3001/api/v1/groups/id/1/users?page=1&limit=10"
echo -e "\n------------------"

curl "http://localhost:3001/api/v1/groups/name/SE-21/users?page=1&limit=10"
echo -e "\n------------------"