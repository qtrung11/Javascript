import React from "react"

interface ReportProps {
  user: any
}

function Report({ user }: ReportProps) {
  console.log('Report render', user)
  return (
    <div>Report</div>
  )
}

export default React.memo(Report, customEqual)

function customEqual(prevProps: any, nextProps: any) {
  console.log("customEqual: ", {
    prevProps,
    nextProps
  })
  return prevProps.user.name === nextProps.user.name;
}