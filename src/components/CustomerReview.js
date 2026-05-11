import React from 'react'
import '../CSS/CustomerReview.css'

const reviews = [
  {
    id: 1,
    name: 'Shelly Russel',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    review:
      "Just got my hands on some absolutely awesome plants, and I couldn't be happier!"
  },
  {
    id: 2,
    name: 'Lula Rolfson',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    review:
      "Each one has its own unique charm and personality, and they've already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.",
    active: true
  },
  {
    id: 3,
    name: 'Carol Huels',
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
    review:
      "It's like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!"
  }
]

const CustomerReview = () => {
  return (
    <section className='section'>
      <div className='title-box'>
        <h2 className='title'>Customer Review</h2>
      </div>

      <div className='review-container'>
        {reviews.map(item => (
          <div
            className={`review-card glass-effect ${
              item.active ? 'active-review-card' : ''
            }`}
            key={item.id}
          >
            <div className='review-body'>
              <div className='review-header'>
                <div className='review-profile-img'>
                  <img src={item.image} alt={item.name} />
                </div>
                <div className='review-name-stars'>
                  <h3 className='review-name'>{item.name}</h3>
                  <div className='review-stars'>★ ★ ★ ★ ☆</div>
                </div>
              </div>

              <p className='review-text'>{item.review}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CustomerReview
