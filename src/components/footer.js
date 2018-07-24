
import React from 'react'
import styles from './footer.module.css'
import Link from 'gatsby-link'

/* icons */
import address from '../icon/address.png'
import experience from '../icon/experience.png'
import facebook from '../icon/facebook.png'
import line from '../icon/line.png'
import linkedin from '../icon/linkedin.png'
import number from '../icon/number.png'
import profile from '../icon/profile.png'

const Footer = () => (
  <div>

    <div className={styles.profile}>
      <div className={styles.item1item1}>
        <img src={profile}></img>
      </div>
      <div className={styles.item1item2}>
        <b>Matt</b> Kang
        <div><span className={styles.item1item3}>NFA ID 0478163</span></div>
      </div>
    </div>

    <div className={styles.item1}>

        <div className={styles.secondItem}>
          <img src={experience} className={styles.item3item1}>
          </img>
          <div className={styles.padding}>
            <div className={styles.content}>
              Futures/Forex Senior Representative
            </div>
            <div className={styles.subtitle}>
              Cannon Trading Company
            </div>
          </div>
        </div>

        <div className={styles.item4}>
          <div>
            <div className={styles.item4item1}><img src={number}></img></div>
            <div className={styles.item4item1}><img src={address}></img></div>
          </div>
          <div>
            <div className={styles.item4item2text1}>310-859-9572
            </div>
            <div className={styles.item4item2text2}>9301 Wilshire Blvd. Suite #515<br/>
              Beverly Hills, CA 90210
            </div>
          </div>
        </div>


    </div>
<<<<<<< HEAD
    <div className={styles.disclosure}>
      Trading futures and options involves substantial risk of loss and is not suitable for all investors. <Link to="/disclosure">Full Disclosure</Link>
=======
    <div>
      Risk Disclosure-
      Trading futures and options involves substantial risk of loss and is not suitable for all investors. Past performance is not necessarily indicative of future results. The risk of loss in trading commodity interests can be substantial. You should therefore carefully consider whether such trading is suitable for you in light of your financial condition. The placement of contingent orders by you or your trading advisor, such as a “stop-loss” or “stop-limit” order, will not necessarily limit your losses to the intended amounts, since market conditions may make it impossible to execute such orders. The high degree of leverage that is often obtainable in commodity interest trading can work against you as well as for you. The use of leverage can lead to large losses as well as gains.


      Risk Warning
      Before deciding to participate in the Forex market, you should carefully consider your investment objectives, level of experience and risk appetite. Most importantly, do not invest money you cannot afford to lose.

      There is considerable exposure to risk in any off-exchange foreign exchange transaction, including, but not limited to, leverage, creditworthiness, limited regulatory protection and market volatility that may substantially affect the price, or liquidity of a currency or currency pair.

      Moreover, the leveraged nature of forex trading means that any market movement will have an equally proportional effect on your deposited funds. This may work against you as well as for you. The possibility exists that you could sustain a total loss of initial margin funds and be required to deposit additional funds to maintain your position. If you fail to meet any margin requirement, your position may be liquidated and you will be responsible for any resulting losses.

      There are risks associated with utilizing an Internet-based trading system including, but not limited to, the failure of hardware, software, and Internet connection.

      Any opinions, news, research, analyses, prices, or other information contained on this website are provided as general market commentary, and do not constitute investment advice. The content on this website is subject to change at any time without notice.
>>>>>>> 148b6d01ea61722d0b244b1e2db034cbe2568c55
    </div>
    <div className={styles.disclosure}>
      선물, 포렉스 및 옵션 투자는 손실 위험이 크며 모든 투자자에게 적합 하지 않을 수 있습니다. <Link to="/disclosure">전체 위험 공시</Link>
    </div>
  </div>

  //
  // <div className={styles.container}>
  //
  //   //item3

  //
  //   //item4

  // </div>
)

export default Footer
