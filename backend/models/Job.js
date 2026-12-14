
// const mongoose = require('mongoose');

// const jobSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     company: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     location: {
//       type: String,
//       default: 'Not specified',
//     },

//     description: {
//       type: String,
//       required: true,
//     },

//     employmentType: {
//       type: String,
//       enum: [
//         'Full-time',
//         'Part-time',
//         'Internship',
//         'Contract',
//         'Remote',
//       ],
//       default: 'Full-time',
//     },

//     experienceLevel: {
//       type: String,
//       default: 'Fresher',
//     },

//     salaryRange: {
//       type: String,
//       default: 'Not disclosed',
//     },

//     requiredSkills: {
//       type: [String],
//       default: [],
//     },

//     applicationDeadline: {
//       type: Date,
//     },

//     createdBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'User',
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// module.exports = mongoose.model('Job', jobSchema);
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      default: 'Not specified',
    },

    description: {
      type: String,
      required: true,
    },

    employmentType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote'],
      default: 'Full-time',
    },

    experienceLevel: {
      type: String,
      default: 'Fresher',
    },

    salaryRange: {
      type: String,
      default: 'Not disclosed',
    },

    requiredSkills: {
      type: [String],
      default: [],
    },

    applicationDeadline: {
      type: Date,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Job', jobSchema);