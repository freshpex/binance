"use client"

import Link from 'next/link'
import styles from './index.module.scss'
import { NavigationMenu } from '@/data/navigationMenu'
import { SubMenuCard } from '@/components'
import { useState } from 'react'

export default function NavigationMenus() {
  const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);

  const toggleSubmenu = (index: number) => {
    setActiveSubmenu(activeSubmenu === index ? null : index);
  };

  return (
    <div className={styles.menu}>
      <ul>
        {NavigationMenu?.map((item: any, index) => (
          <li key={index} className={activeSubmenu === index ? styles.active : ''}>
            <div className={styles.menu_item}>
              <Link href="#">{item?.title}</Link>
              {item?.group?.length > 0 && (
                <button 
                  className={styles.mobile_toggle}
                  onClick={() => toggleSubmenu(index)}
                >
                  <span className={`${styles.arrow} ${activeSubmenu === index ? styles.up : styles.down}`} />
                </button>
              )}
            </div>
            
            {item?.group?.length > 0 && (
              <div className={`${styles.sub_menu} ${activeSubmenu === index ? styles.show : ''}`}>
                <div className={styles.group_area}>
                  {item?.group?.map((groupItem: any, groupIndex: any) => (
                    <div className={styles.group} key={groupIndex}>
                      {groupItem?.data?.map((data: any, dataIndex: any) => (
                        <SubMenuCard key={dataIndex} image={data?.image} title={data?.title} description={data?.description} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}