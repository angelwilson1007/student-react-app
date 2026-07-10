import React from 'react'
import NavigationBar from './NavigationBar'

const SearchStudent = () => {
  return (
    <div>
  <NavigationBar/>
        <div className="container">
            <div className="row col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <div className="row">
                    <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                        <laabel className="form-label">admission no</laabel>
                        <input type="text" className="form control" />
                    </div>
                    <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                        <button className="btn btn-primary">search</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default SearchStudent