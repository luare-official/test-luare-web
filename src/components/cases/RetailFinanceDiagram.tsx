import styles from "./R5CaseLayout.module.css";
import {retailFinanceCase,type RetailFinanceLocale} from "@/lib/retailFinanceCase";
export default function RetailFinanceDiagram({locale}:{locale:RetailFinanceLocale}){
 const x=retailFinanceCase[locale];
 return <div className={styles.visual}>
  <div className={styles.visualTop}>CLIENT<span>{x.inputLabel}</span></div>
  <div className={styles.retailGrid}>{x.inputs.map(v=><div key={v} className={styles.visualNode}><b>{v}</b></div>)}</div>
  <div className={styles.retailDown} aria-hidden="true">↓</div>
  <div className={styles.visualAction}><b>LUARE — {x.processLabel}</b>{x.process.map(v=><span key={v}>{v}</span>)}</div>
  <div className={styles.retailDown} aria-hidden="true">↓</div>
  <div className={styles.visualBottom}>TO BE<span>{x.outputLabel}</span><div className={styles.retailGrid}>{x.outputs.map(v=><div className={styles.visualNode} key={v}>{v}</div>)}</div></div>
 </div>;
}
