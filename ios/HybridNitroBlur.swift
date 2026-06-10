//
//  HybridNitroBlur.swift
//  Pods
//
//  Created by rutvik24 on 6/10/2026.
//

import Foundation
import UIKit

class HybridNitroBlur : HybridNitroBlurSpec {
  // UIView
  var view: UIView = UIView()

  // Props
  var isRed: Bool = false {
    didSet {
      view.backgroundColor = isRed ? .red : .black
    }
  }
}
