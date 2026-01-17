// Core backend dependencies
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");
const fs = require("fs");

// File upload
const multer = require("multer");

// MongoDB
const mongoose = require("mongoose");


const dotenv = require("dotenv");


const Recipe = require("./Models/Recipe");

