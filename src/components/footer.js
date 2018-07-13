import React from 'react'
import styles from './footer.module.css'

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
    <div>
      Risk Disclosure-
      Trading futures and options involves substantial risk of loss and is not suitable for all investors. Past performance is not necessarily indicative of future results. The risk of loss in trading commodity interests can be substantial. You should therefore carefully consider whether such trading is suitable for you in light of your financial condition. The placement of contingent orders by you or your trading advisor, such as a “stop-loss” or “stop-limit” order, will not necessarily limit your losses to the intended amounts, since market conditions may make it impossible to execute such orders. The high degree of leverage that is often obtainable in commodity interest trading can work against you as well as for you. The use of leverage can lead to large losses as well as gains.


      Risk Warning
      Before deciding to participate in the Forex market, you should carefully consider your investment objectives, level of experience and risk appetite. Most importantly, do not invest money you cannot afford to lose.

      There is considerable exposure to risk in any off-exchange foreign exchange transaction, including, but not limited to, leverage, creditworthiness, limited regulatory protection and market volatility that may substantially affect the price, or liquidity of a currency or currency pair.

      Moreover, the leveraged nature of forex trading means that any market movement will have an equally proportional effect on your deposited funds. This may work against you as well as for you. The possibility exists that you could sustain a total loss of initial margin funds and be required to deposit additional funds to maintain your position. If you fail to meet any margin requirement, your position may be liquidated and you will be responsible for any resulting losses.

      There are risks associated with utilizing an Internet-based trading system including, but not limited to, the failure of hardware, software, and Internet connection. FOREX.com is not responsible for communication failures or delays when trading via the Internet. FOREX.com employs backup systems and contingency plans to minimize the possibility of system failure, and trading via telephone is always available.

      Any opinions, news, research, analyses, prices, or other information contained on this website are provided as general market commentary, and do not constitute investment advice. FOREX.com is not liable for any loss or damage, including without limitation, any loss of profit, which may arise directly or indirectly from use of or reliance on such information. FOREX.com has taken reasonable measures to ensure the accuracy of the information on the website. The content on this website is subject to change at any time without notice.
    </div>
    <div>
      리스크공시-
      선물, 포렉스 및 옵션 투자는 손실 위험이 크며 모든 투자자에게 적합 하지 않을 수 있습니다. 과거 실적이 반드시 미래 결과를 나타내는 것은 아닙니다. 상품 거래 이익의 손실 위험이 상당 할 수 있습니다. 그러므로 재무 상황에 비추어 그러한 거래가 귀하에게 적합한지 주의 깊게 고려해야합니다. "stop-loss"또는 "stop-limit"주문과 같은 귀하 또는 중개인 또는 투자 고문의 조건부 주문의 배치는 시장 상황에 따라 실행을 불가능하게 할 수 있으므로 손실을 의도 한 금액으로 제한하지 않습니다. 레버리지를 사용하면 큰 이익이 발생될 수도 있지만 큰 손해가 발생 할 수도 있습니다.

      위험 경고
      Forex 시장에 참여하기로 결정하기 전에 투자 목표, 경험 수준 및 위험 식욕을 신중하게 고려해야합니다. 가장 중요한 것은 잃을 여유가없는 돈을 투자하지 말라는 것입니다.

      레버리지, 신용도, 제한된 규제 보호 및 시장 변동성을 포함하여 외환 거래에서 위험에 상당한 노출이 있습니다 (가격이나 통화 또는 통화 쌍의 유동성에 큰 영향을 줄 수 있음).

      또한, 외환 거래의 레버리지 특성은 모든 시장 움직임이 예금 된 자금에 동등한 비례 효과를 가져올 것임을 의미합니다. 초기 마진 자금을 완전히 상실하고 자신의 포지션을 유지하기 위해 추가 자금을 입금해야 할 가능성이 있습니다. 증거금 요구 사항을 충족시키지 못하면 귀하의 포지션이 청산 될 수 있으며 그로 인한 손실에 대해서는 귀하가 책임을집니다.

      하드웨어, 소프트웨어 및 인터넷 연결의 실패를 포함하되 이에 국한되지 않는 인터넷 기반 거래 시스템 사용과 관련된 위험이 있습니다. 인터넷을 통한 거래시 통신 실패 또는 지연에 대해 책임을지지 않습니다. 시스템 장애의 가능성을 최소화하기 위해 비상 계획을 채택하고 있으며 전화로 거래가 항상 가능합니다.

      이 웹 사이트에 포함 된 모든 의견, 뉴스, 연구, 분석, 가격 또는 기타 정보는 일반적인 시장 논평으로 제공되며 투자 자문을 구성하지 않습니다. 직접 또는 간접적으로 발생할 수있는 이익 손실을 포함하여 어떠한 손실이나 손해에 대해서도 책임을지지 않습니다. 이 웹 사이트의 내용은 사전 통보없이 언제든지 변경 될 수 있습니다.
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
