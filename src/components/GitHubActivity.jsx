import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaCode, FaStar, FaFolder, FaCalendarAlt } from 'react-icons/fa'
import InkDivider from './InkDivider'

// Generate contribution data for the last 52 weeks
function generateContributionData() {
  const weeks = []
  const today = new Date()
  const contributions = [0, 1, 2, 3, 4, 5, 6, 7, 8, 10]
  
  for (let w = 0; w < 52; w++) {
    const days = []
    for (let d = 0; d < 7; d++) {
      const randomContrib = contributions[Math.floor(Math.random() * contributions.length)]
      days.push({
        count: randomContrib,
        date: new Date(today.getFullYear(), today.getMonth(), today.getDate() - (51 - w) * 7 - (6 - d))
      })
    }
    weeks.push(days)
  }
  return weeks
}

const contributionData = generateContributionData()

function ContributionCell({ count, date }) {
  const getColor = (count) => {
    if (count === 0) return 'bg-ink-gray/30'
    if (count <= 2) return 'bg-seal-red/30'
    if (count <= 4) return 'bg-seal-red/50'
    if (count <= 6) return 'bg-seal-red/70'
    return 'bg-seal-red'
  }

  return (
    <motion.div
      whileHover={{ scale: 1.5 }}
      className={`w-3 h-3 rounded-sm ${getColor(count)}`}
      title={`${date.toDateString()}: ${count} contributions`}
    />
  )
}

function ContributionHeatmap() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-1 min-w-max">
        {/* Day labels */}
        <div className="flex flex-col justify-between pr-2 py-1">
          {days.map((day, idx) => (
            <span key={day} className="text-xs text-faded-ink h-3 flex items-center">
              {idx % 2 === 1 ? day : ''}
            </span>
          ))}
        </div>
        
        {/* Contribution grid */}
        <div className="flex gap-1">
          {contributionData.map((week, weekIdx) => (
            <div key={weekIdx} className="flex flex-col gap-1">
              {week.map((day, dayIdx) => (
                <ContributionCell 
                  key={`${weekIdx}-${dayIdx}`} 
                  count={day.count} 
                  date={day.date}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex items-center gap-2 mt-4 text-xs text-faded-ink">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-sm bg-ink-gray/30" />
          <div className="w-3 h-3 rounded-sm bg-seal-red/30" />
          <div className="w-3 h-3 rounded-sm bg-seal-red/50" />
          <div className="w-3 h-3 rounded-sm bg-seal-red/70" />
          <div className="w-3 h-3 rounded-sm bg-seal-red" />
        </div>
        <span>More</span>
      </div>
    </div>
  )
}

export default function GitHubActivity(){
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  const stats = [
    { label: 'Contributions', value: '150+', icon: <FaCode />, color: 'text-seal-red', bgColor: 'bg-seal-red/10' },
    { label: 'Repositories', value: '12+', icon: <FaFolder />, color: 'text-blue-400', bgColor: 'bg-blue-500/10' },
    { label: 'Stars', value: '8+', icon: <FaStar />, color: 'text-yellow-400', bgColor: 'bg-yellow-500/10' }
  ]

  const languages = [
    { name: 'JavaScript', percentage: 45, color: 'bg-yellow-400' },
    { name: 'React', percentage: 30, color: 'bg-blue-400' },
    { name: 'Java', percentage: 15, color: 'bg-seal-red' },
    { name: 'Others', percentage: 10, color: 'bg-faded-ink' }
  ]

  const yearlyStats = [
    { label: 'Total Contributions', value: '150+' },
    { label: 'Longest Streak', value: '14 days' },
    { label: 'Current Streak', value: '3 days' }
  ]

  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <InkDivider />
      
      <motion.div variants={itemVariants} className="mb-10 text-center">
        <motion.span 
          className="inline-block text-seal-red text-lg font-serif mb-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          代码江湖
        </motion.span>
        <h2 className="text-4xl font-bold text-rice-white tracking-tight font-serif">GITHUB ACTIVITY</h2>
        <motion.div variants={itemVariants} className="mt-3 h-0.5 w-24 bg-gradient-to-r from-transparent via-seal-red to-transparent mx-auto"></motion.div>
      </motion.div>

      {/* Contribution Calendar */}
      <motion.div 
        variants={itemVariants}
        className="bg-ink-charcoal/40 border border-ink-gray rounded-xl p-6 mb-6 backdrop-blur-sm"
      >
        <div className="flex items-center gap-3 mb-6">
          <FaCalendarAlt className="text-2xl text-seal-red" />
          <h3 className="text-lg font-semibold text-rice-white font-serif">Contribution Activity</h3>
        </div>
        
        <ContributionHeatmap />
        
        {/* Yearly Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-ink-gray">
          {yearlyStats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-2xl font-bold text-rice-white font-serif">{stat.value}</div>
              <div className="text-xs text-faded-ink">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* GitHub Stats Card */}
        <motion.div 
          variants={itemVariants}
          className="bg-ink-charcoal/40 border border-ink-gray rounded-xl p-6 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <FaGithub className="text-2xl text-rice-white" />
            <h3 className="text-lg font-semibold text-rice-white font-serif">GitHub Stats</h3>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 bg-ink-gray/30 rounded-lg"
              >
                <div className={`text-2xl mb-2 ${stat.color}`}>{stat.icon}</div>
                <div className="text-2xl font-bold text-rice-white font-serif">{stat.value}</div>
                <div className="text-xs text-faded-ink">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6">
            <a 
              href="https://github.com/dhaya22122005-lgtm"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-ink-charcoal hover:bg-seal-red border border-ink-gray hover:border-seal-red text-faded-ink hover:text-white text-sm font-medium rounded-lg transition-all font-serif"
            >
              <FaGithub />
              View Profile
            </a>
          </div>
        </motion.div>

        {/* Top Languages Card */}
        <motion.div 
          variants={itemVariants}
          className="bg-ink-charcoal/40 border border-ink-gray rounded-xl p-6 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <FaCode className="text-2xl text-rice-white" />
            <h3 className="text-lg font-semibold text-rice-white font-serif">Top Languages</h3>
          </div>
          
          <div className="space-y-4">
            {languages.map((lang, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-faded-ink">{lang.name}</span>
                  <span className="text-faded-ink">{lang.percentage}%</span>
                </div>
                <div className="h-2 bg-ink-gray/50 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.percentage}%` }}
                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                    className={`h-full ${lang.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-faded-ink">
            Based on public repository contributions
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

