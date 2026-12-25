import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const IvDripIcon = defineComponent({
  name: 'IvDripIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 11V6M19 6H29M24 32V37Q24 42 31 42H37', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '13', y: '10', width: '22', height: '23', rx: '5', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M15 21Q24 25 33 20V28Q33 31 29 31H19Q15 31 15 28Z', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('path', { d: 'M24 14V20M21 17H27', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(3) }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default IvDripIcon;
